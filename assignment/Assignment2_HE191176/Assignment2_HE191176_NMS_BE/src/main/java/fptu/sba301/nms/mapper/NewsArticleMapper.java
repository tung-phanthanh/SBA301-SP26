package fptu.sba301.nms.mapper;

import fptu.sba301.nms.dto.NewsArticleDTO;
import fptu.sba301.nms.entity.NewsArticle;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring", uses = { CategoryMapper.class, TagMapper.class })
public interface NewsArticleMapper {
    NewsArticleDTO toDTO(NewsArticle newsArticle);

    NewsArticle toEntity(NewsArticleDTO newsArticleDTO);
}
