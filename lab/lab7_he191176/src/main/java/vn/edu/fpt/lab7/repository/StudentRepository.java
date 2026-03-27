package vn.edu.fpt.lab7.repository;

import vn.edu.fpt.lab7.dao.StudentDAO;
import vn.edu.fpt.lab7.entity.Student;
import java.util.List;

public class StudentRepository implements IStudentRepository {

    private final StudentDAO studentDAO;

    public StudentRepository() {
        this.studentDAO = new StudentDAO();
    }

    @Override
    public void save(Student student) {
        studentDAO.save(student);
    }

    @Override
    public List<Student> findAll() {
        return studentDAO.findAll();
    }

    @Override
    public Student findById(Long id) {
        return studentDAO.findById(id);
    }

    @Override
    public void update(Student student) {
        studentDAO.update(student);
    }

    @Override
    public void delete(Long id) {
        studentDAO.delete(id);
    }
}
