package fptu.sba301.nms.mapper;

import fptu.sba301.nms.dto.TagDTO;
import fptu.sba301.nms.entity.Tag;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface TagMapper {
    TagDTO toDTO(Tag tag);

    Tag toEntity(TagDTO tagDTO);
}
