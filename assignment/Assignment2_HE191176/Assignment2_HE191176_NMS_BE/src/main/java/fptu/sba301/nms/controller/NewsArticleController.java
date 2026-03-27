package fptu.sba301.nms.controller;

import fptu.sba301.nms.dto.NewsArticleDTO;
import fptu.sba301.nms.service.NewsArticleService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/news")
@RequiredArgsConstructor
public class NewsArticleController {

    private final NewsArticleService newsArticleService;

    @GetMapping
    public List<NewsArticleDTO> getAllNews() {
        return newsArticleService.getAllNews();
    }

    @GetMapping("/active")
    public List<NewsArticleDTO> getActiveNews() {
        return newsArticleService.getActiveNews();
    }

    @GetMapping("/{id}")
    public ResponseEntity<NewsArticleDTO> getNewsById(@PathVariable Integer id) {
        NewsArticleDTO news = newsArticleService.getNewsById(id);
        if (news != null) {
            return ResponseEntity.ok(news);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/search")
    public List<NewsArticleDTO> searchNews(@RequestParam String q) {
        return newsArticleService.searchNews(q);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    public NewsArticleDTO createNews(@Valid @RequestBody NewsArticleDTO newsArticleDTO) {
        return newsArticleService.createNews(newsArticleDTO);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    public ResponseEntity<NewsArticleDTO> updateNews(@PathVariable Integer id,
            @Valid @RequestBody NewsArticleDTO newsArticleDTO) {
        try {
            NewsArticleDTO updatedNews = newsArticleService.updateNews(id, newsArticleDTO);
            return ResponseEntity.ok(updatedNews);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    public ResponseEntity<?> deleteNews(@PathVariable Integer id) {
        newsArticleService.deleteNews(id);
        return ResponseEntity.ok().build();
    }
}
