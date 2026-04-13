package com.imprivata.access.controller;

import com.imprivata.access.model.User;
import com.imprivata.access.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
@CrossOrigin(origins = "${app.cors.allowed-origins}")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody Map<String, String> credentials) {
        String token = authService.authenticate(
            credentials.get("username"),
            credentials.get("password")
        );
        return ResponseEntity.ok(Map.of("token", token));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@RequestHeader("Authorization") String token) {
        authService.invalidateSession(token);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/refresh")
    public ResponseEntity<Map<String, String>> refresh(@RequestHeader("Authorization") String token) {
        String newToken = authService.refreshToken(token);
        return ResponseEntity.ok(Map.of("token", newToken));
    }

    @PostMapping("/mfa/verify")
    public ResponseEntity<Map<String, Boolean>> verifyMFA(@RequestBody Map<String, String> body) {
        boolean verified = authService.verifyMFA(body.get("userId"), body.get("code"));
        return ResponseEntity.ok(Map.of("verified", verified));
    }

    @GetMapping("/sso/redirect")
    public ResponseEntity<Map<String, String>> ssoRedirect(@RequestParam String provider) {
        String redirectUrl = authService.getSSORedirectUrl(provider);
        return ResponseEntity.ok(Map.of("redirectUrl", redirectUrl));
    }
}
