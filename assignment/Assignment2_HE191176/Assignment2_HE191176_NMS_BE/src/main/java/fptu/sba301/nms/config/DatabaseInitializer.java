package fptu.sba301.nms.config;

import fptu.sba301.nms.entity.SystemAccount;
import fptu.sba301.nms.repository.SystemAccountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DatabaseInitializer implements CommandLineRunner {

    private final SystemAccountRepository systemAccountRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        List<SystemAccount> accounts = systemAccountRepository.findAll();
        boolean updated = false;

        for (SystemAccount account : accounts) {
            String currentPassword = account.getAccountPassword();
            // If the password doesn't look like a BCrypt hash (which usually starts with
            // $2a$ or $2b$)
            if (currentPassword != null && !currentPassword.startsWith("$2a$")) {
                account.setAccountPassword(passwordEncoder.encode(currentPassword));
                systemAccountRepository.save(account);
                updated = true;
            }
        }

        if (updated) {
            System.out.println("Migrated plain-text passwords to BCrypt hashes.");
        }

        // Create default admin account if it does not exist
        if (systemAccountRepository.findByAccountEmail("admin").isEmpty()) {
            SystemAccount adminAccount = new SystemAccount();
            adminAccount.setAccountEmail("admin@admin.com");
            adminAccount.setAccountName("admin");
            adminAccount.setAccountPassword(passwordEncoder.encode("123456"));
            adminAccount.setAccountRole(1); // 1 = ADMIN
            systemAccountRepository.save(adminAccount);
            System.out.println("Created default admin account: admin@admin.com / 123456");
        }
    }
}
