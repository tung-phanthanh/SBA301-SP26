package fptu.sba301.lab4_he191176.controller;

import fptu.sba301.lab4_he191176.entity.Orchid;
import fptu.sba301.lab4_he191176.service.OrchidService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/orchids")
public class OrchidController {
    @Autowired
    private OrchidService orchidService;

    @GetMapping
    public ResponseEntity<List<Orchid>> getOrchids() {
        return ResponseEntity.ok(orchidService.getAllOrchids());
    }

    @GetMapping("/{orchidId}")
    public ResponseEntity<Orchid> getOrchidById(@PathVariable  int orchidId) {
        return ResponseEntity.ok(orchidService.getOrchidById(orchidId).orElse(null));
    }

    @PostMapping
    @ResponseStatus(org.springframework.http.HttpStatus.CREATED)
    public Orchid insertOrchid(Orchid orchid) {
        return orchidService.insertOrchid(orchid);
    }

    @PutMapping("/{orchidId}")
    public ResponseEntity<Orchid> updateOrchid(@PathVariable int orchidId, Orchid orchid) {
        return ResponseEntity.ok(orchidService.updateOrchid(orchidId, orchid));
    }

    @DeleteMapping("/{orchidId}")
    public ResponseEntity<String> deleteOrchid(@PathVariable int orchidId) {
        orchidService.deleteOrchid(orchidId);
        return ResponseEntity.ok("Deleted");
    }
}
