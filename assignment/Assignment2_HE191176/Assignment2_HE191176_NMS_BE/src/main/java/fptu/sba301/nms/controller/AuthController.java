package fptu.sba301.nms.controller;

import fptu.sba301.nms.dto.AccountDTO;
import fptu.sba301.nms.dto.JwtAuthResponse;
import fptu.sba301.nms.dto.RegisterRequest;
import fptu.sba301.nms.entity.SystemAccount;
import fptu.sba301.nms.service.AccountService;
import fptu.sba301.nms.security.CustomUserDetails;
import fptu.sba301.nms.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final AccountService accountService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginRequest) {
        String email = loginRequest.get("email");
        String password = loginRequest.get("password");

        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(email, password)
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = tokenProvider.generateToken(authentication);

            CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
            SystemAccount account = userDetails.getSystemAccount();
            
            AccountDTO accountDTO = new AccountDTO();
            accountDTO.setAccountId(account.getAccountId());
            accountDTO.setAccountName(account.getAccountName());
            accountDTO.setAccountEmail(account.getAccountEmail());
            accountDTO.setRole(account.getAccountRole() == 1 ? "ADMIN" : "STAFF");

            return ResponseEntity.ok(new JwtAuthResponse(jwt, accountDTO));
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerStaff(@RequestBody RegisterRequest registerRequest) {
        try {
            accountService.registerStaff(registerRequest);
            return ResponseEntity.ok(Map.of("message", "Staff registered successfully!"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}
