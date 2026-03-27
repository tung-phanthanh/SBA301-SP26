package fptu.sba301.nms.service.impl;

import fptu.sba301.nms.dto.AccountDTO;
import fptu.sba301.nms.dto.RegisterRequest;
import fptu.sba301.nms.entity.SystemAccount;
import fptu.sba301.nms.mapper.AccountMapper;
import fptu.sba301.nms.repository.NewsArticleRepository;
import fptu.sba301.nms.repository.SystemAccountRepository;
import fptu.sba301.nms.service.AccountService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AccountServiceImpl implements AccountService {

    private final SystemAccountRepository accountRepository;
    private final NewsArticleRepository newsArticleRepository;
    private final AccountMapper accountMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    public AccountDTO authenticate(String email, String password) {
        Optional<SystemAccount> accountOpt = accountRepository.findByAccountEmail(email);
        if (accountOpt.isPresent()) {
            SystemAccount account = accountOpt.get();
            if (account.getAccountPassword() != null && account.getAccountPassword().equals(password)) {
                return accountMapper.toDTO(account);
            }
        }
        return null;
    }

    @Override
    public List<AccountDTO> getAllAccounts() {
        return accountRepository.findAll().stream()
                .map(accountMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public AccountDTO getAccountById(Integer id) {
        return accountRepository.findById(id)
                .map(accountMapper::toDTO)
                .orElse(null);
    }

    @Override
    public AccountDTO createAccount(AccountDTO accountDTO) {
        if (accountRepository.existsByAccountEmail(accountDTO.getAccountEmail())) {
            throw new RuntimeException("Email already exists");
        }
        SystemAccount account = accountMapper.toEntity(accountDTO);
        return accountMapper.toDTO(accountRepository.save(account));
    }

    @Override
    public AccountDTO updateAccount(Integer id, AccountDTO accountDTO) {
        SystemAccount account = accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        account.setAccountName(accountDTO.getAccountName());
        account.setAccountEmail(accountDTO.getAccountEmail());
        account.setAccountRole(accountDTO.getAccountRole());

        if (accountDTO.getAccountPassword() != null && !accountDTO.getAccountPassword().isEmpty()) {
            account.setAccountPassword(accountDTO.getAccountPassword());
        }

        return accountMapper.toDTO(accountRepository.save(account));
    }

    @Override
    public boolean deleteAccount(Integer id) {
        if (newsArticleRepository.existsByCreatedById(id)) {
            throw new RuntimeException("Cannot delete account. This account has created news articles.");
        }
        accountRepository.deleteById(id);
        return true;
    }

    @Override
    public void registerStaff(RegisterRequest request) {
        if (accountRepository.findByAccountEmail(request.getAccountEmail()).isPresent()) {
            throw new RuntimeException("Email is already taken!");
        }

        SystemAccount account = new SystemAccount();
        account.setAccountName(request.getAccountName());
        account.setAccountEmail(request.getAccountEmail());
        account.setAccountPassword(passwordEncoder.encode(request.getAccountPassword()));
        account.setAccountRole(2); // 2 = Staff

        accountRepository.save(account);
    }
}
