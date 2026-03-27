package fptu.sba301.nms.security;

import fptu.sba301.nms.entity.SystemAccount;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;

public class CustomUserDetails implements UserDetails {

    private final SystemAccount systemAccount;

    public CustomUserDetails(SystemAccount systemAccount) {
        this.systemAccount = systemAccount;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // Map accountRole to Spring Security Roles
        // 1 = ADMIN, 2 = STAFF
        String roleName = systemAccount.getAccountRole() == 1 ? "ROLE_ADMIN" : "ROLE_STAFF";
        return Collections.singletonList(new SimpleGrantedAuthority(roleName));
    }

    @Override
    public String getPassword() {
        return systemAccount.getAccountPassword();
    }

    @Override
    public String getUsername() {
        return systemAccount.getAccountEmail(); // User logs in via Email
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
    
    public SystemAccount getSystemAccount() {
        return this.systemAccount;
    }
}
