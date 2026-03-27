package fptu.sba301.nms.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private long totalNews;
    private long activeNews;
    private long totalCategories;
    private long totalAccounts;
    private long totalTags;
}
