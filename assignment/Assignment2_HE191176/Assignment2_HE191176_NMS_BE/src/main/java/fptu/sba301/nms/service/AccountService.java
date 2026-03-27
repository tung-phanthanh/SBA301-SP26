package fptu.sba301.nms.service;

import fptu.sba301.nms.dto.AccountDTO;

import fptu.sba301.nms.dto.RegisterRequest;

import java.util.List;

public interface AccountService {
    AccountDTO authenticate(String email, String password);
    List<AccountDTO> getAllAccounts();
    AccountDTO getAccountById(Integer id);
    AccountDTO createAccount(AccountDTO accountDTO);
    AccountDTO updateAccount(Integer id, AccountDTO accountDTO);
    boolean deleteAccount(Integer id);
    void registerStaff(RegisterRequest request);
}
