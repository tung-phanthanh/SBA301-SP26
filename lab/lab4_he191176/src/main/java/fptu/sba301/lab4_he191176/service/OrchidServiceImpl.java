package fptu.sba301.lab4_he191176.service;

import fptu.sba301.lab4_he191176.entity.Orchid;
import fptu.sba301.lab4_he191176.repository.OrchidRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrchidServiceImpl implements OrchidService {
    @Autowired
    private OrchidRepository orchidRepository;

    @Override
    public List<Orchid> getAllOrchids() {
        return orchidRepository.findAll();
    }

    @Override
    public Orchid insertOrchid(Orchid orchid) {
        return orchidRepository.save(orchid);
    }

    @Override
    public Orchid updateOrchid(int orchidId, Orchid orchid) {
        Orchid o = orchidRepository.findById(orchidId).orElse(null);
        if (o != null) {
            o.setOrchidName(orchid.getOrchidName());
            o.setOrchidDescription(orchid.getOrchidDescription());
        }
        return null;
    }

    @Override
    public void deleteOrchid(int orchidId) {
        orchidRepository.deleteById(orchidId);
    }

    @Override
    public Optional<Orchid> getOrchidById(int orchidId) {
        return orchidRepository.findById(orchidId);
    }
}
