package fptu.sba301.nms.service;

import fptu.sba301.nms.dto.NewsArticleDTO;

import java.util.List;

public interface NewsArticleService {
    List<NewsArticleDTO> getAllNews();
    List<NewsArticleDTO> getActiveNews();
    NewsArticleDTO getNewsById(Integer id);
    List<NewsArticleDTO> searchNews(String keyword);
    NewsArticleDTO createNews(NewsArticleDTO newsArticleDTO);
    NewsArticleDTO updateNews(Integer id, NewsArticleDTO newsArticleDTO);
    void deleteNews(Integer id);
}
