package fptu.sba301.nms.service.impl;

import fptu.sba301.nms.dto.CategoryDTO;
import fptu.sba301.nms.entity.Category;
import fptu.sba301.nms.mapper.CategoryMapper;
import fptu.sba301.nms.repository.CategoryRepository;
import fptu.sba301.nms.repository.NewsArticleRepository;
import fptu.sba301.nms.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    private final NewsArticleRepository newsArticleRepository;

    private final CategoryMapper categoryMapper;

    @Override
    public List<CategoryDTO> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(categoryMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public CategoryDTO getCategoryById(Integer id) {
        return categoryRepository.findById(id)
                .map(categoryMapper::toDTO)
                .orElse(null);
    }

    @Override
    public CategoryDTO createCategory(CategoryDTO categoryDTO) {
        Category category = categoryMapper.toEntity(categoryDTO);
        return categoryMapper.toDTO(categoryRepository.save(category));
    }

    @Override
    public CategoryDTO updateCategory(Integer id, CategoryDTO categoryDTO) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        category.setCategoryName(categoryDTO.getCategoryName());
        category.setCategoryDescription(categoryDTO.getCategoryDescription());
        category.setParentCategoryId(categoryDTO.getParentCategoryId());
        category.setIsActive(categoryDTO.getIsActive());

        return categoryMapper.toDTO(categoryRepository.save(category));
    }

    @Override
    public void deleteCategory(Integer id) {
        if (newsArticleRepository.existsByCategoryCategoryId(id)) {
            throw new RuntimeException("Cannot delete category. It is being used by news articles.");
        }
        categoryRepository.deleteById(id);
    }
}
