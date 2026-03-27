package fptu.sba301.nms.service;

import fptu.sba301.nms.dto.TagDTO;

import java.util.List;

public interface TagService {
    List<TagDTO> getAllTags();

    TagDTO getTagById(Integer id);

    TagDTO createTag(TagDTO tagDTO);

    TagDTO updateTag(Integer id, TagDTO tagDTO);

    void deleteTag(Integer id);
}
