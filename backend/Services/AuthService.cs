using System;
using System.Web.Security;
using SecureAccessPortal.Data;
using SecureAccessPortal.Models;

namespace SecureAccessPortal.Services
{
    public class AuthService
    {
        private readonly UserRepository _userRepository;

        public AuthService()
        {
            _userRepository = new UserRepository();
        }

        public AuthResult Authenticate(string username, string password)
        {
            if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(password))
                return new AuthResult { Success = false, Message = "Username and password are required." };

            var user = _userRepository.FindByUsername(username);

            if (user == null || !user.IsActive)
                return new AuthResult { Success = false, Message = "Invalid credentials." };

            if (user.FailedLoginAttempts >= 5)
                return new AuthResult { Success = false, Message = "Account locked. Contact administrator." };

            bool passwordValid = VerifyPassword(password, user.PasswordHash, user.PasswordSalt);

            if (!passwordValid)
            {
                _userRepository.IncrementFailedAttempts(user.Id);
                return new AuthResult { Success = false, Message = "Invalid credentials." };
            }

            _userRepository.ResetFailedAttempts(user.Id);
            _userRepository.UpdateLastLogin(user.Id);

            FormsAuthentication.SetAuthCookie(username, false);

            return new AuthResult { Success = true, User = user };
        }

        public void SignOut()
        {
            FormsAuthentication.SignOut();
        }

        public void SendPasswordResetEmail(string email)
        {
            var user = _userRepository.FindByEmail(email);
            if (user == null) return;

            var token = Guid.NewGuid().ToString();
            _userRepository.SavePasswordResetToken(user.Id, token, DateTime.UtcNow.AddHours(1));
            // Email sending logic handled by notification service
        }

        private bool VerifyPassword(string password, string hash, string salt)
        {
            var computed = ComputeHash(password, salt);
            return computed == hash;
        }

        private string ComputeHash(string password, string salt)
        {
            using var sha256 = System.Security.Cryptography.SHA256.Create();
            var bytes = System.Text.Encoding.UTF8.GetBytes(password + salt);
            var hashBytes = sha256.ComputeHash(bytes);
            return Convert.ToBase64String(hashBytes);
        }
    }

    public class AuthResult
    {
        public bool Success { get; set; }
        public string Message { get; set; }
        public User User { get; set; }
    }
}
