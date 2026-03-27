package fptu.sba301.nms.service.impl;

import fptu.sba301.nms.dto.NewsArticleDTO;
import fptu.sba301.nms.entity.NewsArticle;
import fptu.sba301.nms.mapper.CategoryMapper;
import fptu.sba301.nms.mapper.NewsArticleMapper;
import fptu.sba301.nms.repository.NewsArticleRepository;
import fptu.sba301.nms.service.NewsArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NewsArticleServiceImpl implements NewsArticleService {

    private final NewsArticleRepository newsArticleRepository;

    private final NewsArticleMapper newsArticleMapper;

    private final CategoryMapper categoryMapper;

    @Override
    public List<NewsArticleDTO> getAllNews() {
        return newsArticleRepository.findAll().stream()
                .map(newsArticleMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<NewsArticleDTO> getActiveNews() {
        return newsArticleRepository.findByNewsStatusTrue().stream()
                .map(newsArticleMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public NewsArticleDTO getNewsById(Integer id) {
        return newsArticleRepository.findById(id)
                .map(newsArticleMapper::toDTO)
                .orElse(null);
    }

    @Override
    public List<NewsArticleDTO> searchNews(String keyword) {
        return newsArticleRepository.findByNewsTitleContainingOrHeadlineContaining(keyword, keyword).stream()
                .map(newsArticleMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public NewsArticleDTO createNews(NewsArticleDTO newsArticleDTO) {
        NewsArticle newsArticle = newsArticleMapper.toEntity(newsArticleDTO);
        newsArticle.setCreatedDate(LocalDateTime.now());
        newsArticle.setModifiedDate(LocalDateTime.now());

        return newsArticleMapper.toDTO(newsArticleRepository.save(newsArticle));
    }

    @Override
    public NewsArticleDTO updateNews(Integer id, NewsArticleDTO newsArticleDTO) {
        NewsArticle newsArticle = newsArticleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("News Article not found"));

        newsArticle.setNewsTitle(newsArticleDTO.getNewsTitle());
        newsArticle.setHeadline(newsArticleDTO.getHeadline());
        newsArticle.setNewsContent(newsArticleDTO.getNewsContent());
        newsArticle.setNewsSource(newsArticleDTO.getNewsSource());
        if (newsArticleDTO.getCategory() != null) {
            newsArticle.setCategory(categoryMapper.toEntity(newsArticleDTO.getCategory()));
        }

        newsArticle.setNewsStatus(newsArticleDTO.getNewsStatus());
        newsArticle.setUpdatedById(newsArticleDTO.getUpdatedById());
        newsArticle.setModifiedDate(LocalDateTime.now());
        return newsArticleMapper.toDTO(newsArticleRepository.save(newsArticle));
    }

    @Override
    public void deleteNews(Integer id) {
        newsArticleRepository.deleteById(id);
    }
}
