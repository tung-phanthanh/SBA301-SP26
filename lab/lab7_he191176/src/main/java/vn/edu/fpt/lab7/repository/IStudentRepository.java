package vn.edu.fpt.lab7.repository;

import vn.edu.fpt.lab7.entity.Student;
import java.util.List;

public interface IStudentRepository {
    void save(Student student);
    List<Student> findAll();
    Student findById(Long id);
    void update(Student student);
    void delete(Long id);
}
