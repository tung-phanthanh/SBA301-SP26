package fptu.sba301.nms.service.impl;

import fptu.sba301.nms.dto.TagDTO;
import fptu.sba301.nms.entity.Tag;
import fptu.sba301.nms.mapper.TagMapper;
import fptu.sba301.nms.repository.TagRepository;
import fptu.sba301.nms.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TagServiceImpl implements TagService {

    private final TagRepository tagRepository;
    private final TagMapper tagMapper;

    @Override
    public List<TagDTO> getAllTags() {
        return tagRepository.findAll().stream()
                .map(tagMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public TagDTO getTagById(Integer id) {
        Tag tag = tagRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tag not found"));
        return tagMapper.toDTO(tag);
    }

    @Override
    public TagDTO createTag(TagDTO tagDTO) {
        Tag tag = tagMapper.toEntity(tagDTO);
        Tag savedTag = tagRepository.save(tag);
        return tagMapper.toDTO(savedTag);
    }

    @Override
    public TagDTO updateTag(Integer id, TagDTO tagDTO) {
        Tag existingTag = tagRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tag not found"));

        existingTag.setTagName(tagDTO.getTagName());
        existingTag.setNote(tagDTO.getNote());

        Tag updatedTag = tagRepository.save(existingTag);
        return tagMapper.toDTO(updatedTag);
    }

    @Override
    public void deleteTag(Integer id) {
        if (!tagRepository.existsById(id)) {
            throw new RuntimeException("Tag not found");
        }
        tagRepository.deleteById(id);
    }
}
