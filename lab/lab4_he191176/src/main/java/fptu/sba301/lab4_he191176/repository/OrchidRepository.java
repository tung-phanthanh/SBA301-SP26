package fptu.sba301.lab4_he191176.repository;

import fptu.sba301.lab4_he191176.entity.Orchid;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrchidRepository extends JpaRepository<Orchid, Integer> {
}
