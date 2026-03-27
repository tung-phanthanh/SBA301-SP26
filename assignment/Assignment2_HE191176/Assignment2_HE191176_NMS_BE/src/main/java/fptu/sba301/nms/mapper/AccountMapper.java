package fptu.sba301.nms.mapper;

import fptu.sba301.nms.dto.AccountDTO;
import fptu.sba301.nms.entity.SystemAccount;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AccountMapper {
    AccountDTO toDTO(SystemAccount systemAccount);

    SystemAccount toEntity(AccountDTO accountDTO);
}
