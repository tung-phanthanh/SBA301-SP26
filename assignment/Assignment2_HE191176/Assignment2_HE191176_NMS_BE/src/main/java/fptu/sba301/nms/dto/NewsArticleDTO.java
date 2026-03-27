package fptu.sba301.nms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class NewsArticleDTO {
    private Integer newsArticleId;

    @NotBlank(message = "Title is required")
    @Size(max = 400, message = "Title too long")
    private String newsTitle;

    @NotBlank(message = "Headline is required")
    @Size(max = 150, message = "Headline too long")
    private String headline;

    private LocalDateTime createdDate;

    @NotBlank(message = "Content is required")
    @Size(max = 4000, message = "Content too long")
    private String newsContent;

    private String newsSource;
    private CategoryDTO category;
    private Boolean newsStatus;
    private Integer createdById;
    private Integer updatedById;
    private LocalDateTime modifiedDate;
    private Set<TagDTO> tags;
}
