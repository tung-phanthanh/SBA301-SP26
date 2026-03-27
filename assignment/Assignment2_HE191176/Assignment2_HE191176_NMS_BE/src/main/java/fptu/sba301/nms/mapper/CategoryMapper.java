package fptu.sba301.nms.mapper;

import fptu.sba301.nms.dto.CategoryDTO;
import fptu.sba301.nms.entity.Category;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface CategoryMapper {
    CategoryDTO toDTO(Category category);

    Category toEntity(CategoryDTO categoryDTO);
}
