package fptu.sba301.nms.repository;

import fptu.sba301.nms.entity.NewsArticle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NewsArticleRepository extends JpaRepository<NewsArticle, Integer> {
    List<NewsArticle> findByNewsStatusTrue();

    long countByNewsStatus(Boolean status);

    boolean existsByCategoryCategoryId(Integer categoryId);

    boolean existsByCreatedById(Integer accountId);

    List<NewsArticle> findByNewsTitleContainingOrHeadlineContaining(String title, String headline);

}
