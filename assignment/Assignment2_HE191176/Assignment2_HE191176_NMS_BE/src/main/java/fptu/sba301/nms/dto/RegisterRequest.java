package fptu.sba301.nms.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String accountName;
    private String accountEmail;
    private String accountPassword;
}
