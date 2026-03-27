package fptu.sba301.lab4_he191176.service;

import fptu.sba301.lab4_he191176.entity.Orchid;

import java.util.List;
import java.util.Optional;

public interface OrchidService {
    List<Orchid> getAllOrchids();

    Orchid insertOrchid(Orchid orchid);

    Orchid updateOrchid(int orchidId, Orchid orchid);

    void deleteOrchid(int orchidId);

    Optional<Orchid> getOrchidById(int orchidId);
}
