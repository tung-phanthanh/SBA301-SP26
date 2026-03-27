package fptu.sba301.nms.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class JwtAuthResponse {
    private String accessToken;
    private String tokenType = "Bearer";
    private AccountDTO user;

    public JwtAuthResponse(String accessToken, AccountDTO user) {
        this.accessToken = accessToken;
        this.user = user;
    }
}
