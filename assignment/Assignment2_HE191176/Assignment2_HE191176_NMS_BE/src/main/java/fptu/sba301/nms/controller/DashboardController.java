package fptu.sba301.nms.controller;

import fptu.sba301.nms.dto.DashboardStatsDTO;
import fptu.sba301.nms.repository.CategoryRepository;
import fptu.sba301.nms.repository.NewsArticleRepository;
import fptu.sba301.nms.repository.SystemAccountRepository;
import fptu.sba301.nms.repository.TagRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final NewsArticleRepository newsArticleRepository;
    private final CategoryRepository categoryRepository;
    private final SystemAccountRepository systemAccountRepository;
    private final TagRepository tagRepository;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getStats() {
        long totalNews = newsArticleRepository.count();
        long activeNews = newsArticleRepository.countByNewsStatus(true);
        long totalCategories = categoryRepository.count();
        long totalAccounts = systemAccountRepository.count();
        long totalTags = tagRepository.count();

        DashboardStatsDTO stats = DashboardStatsDTO.builder()
                .totalNews(totalNews)
                .activeNews(activeNews)
                .totalCategories(totalCategories)
                .totalAccounts(totalAccounts)
                .totalTags(totalTags)
                .build();

        return ResponseEntity.ok(stats);
    }
}
