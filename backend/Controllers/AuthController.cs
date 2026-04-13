using System;
using System.Web.Mvc;
using SecureAccessPortal.Services;
using SecureAccessPortal.Models;

namespace SecureAccessPortal.Controllers
{
    public class AuthController : Controller
    {
        private readonly AuthService _authService;
        private readonly AuditService _auditService;

        public AuthController()
        {
            _authService = new AuthService();
            _auditService = new AuditService();
        }

        [HttpGet]
        public ActionResult Login()
        {
            if (User.Identity.IsAuthenticated)
                return RedirectToAction("Index", "Dashboard");
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Login(LoginViewModel model)
        {
            if (!ModelState.IsValid)
                return View(model);

            var result = _authService.Authenticate(model.Username, model.Password);

            if (result.Success)
            {
                _auditService.LogEvent(model.Username, "LOGIN_SUCCESS", Request.UserHostAddress);
                return RedirectToAction("Index", "Dashboard");
            }

            _auditService.LogEvent(model.Username, "LOGIN_FAILED", Request.UserHostAddress);
            ModelState.AddModelError("", "Invalid username or password.");
            return View(model);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Logout()
        {
            _auditService.LogEvent(User.Identity.Name, "LOGOUT", Request.UserHostAddress);
            _authService.SignOut();
            return RedirectToAction("Login");
        }
    }
}
