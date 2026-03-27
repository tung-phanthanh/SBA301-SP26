package vn.edu.fpt.lab7.service;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import vn.edu.fpt.lab7.entity.Book;
import vn.edu.fpt.lab7.entity.Student;
import vn.edu.fpt.lab7.util.HibernateUtil;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
public class StudentServiceTest {

    private static IStudentService studentService;
    private static Long testStudentId;

    @BeforeAll
    public static void setUp() {
        studentService = new StudentService();
    }

    @AfterAll
    public static void tearDown() {
        if (HibernateUtil.getSessionFactory() != null) {
            HibernateUtil.getSessionFactory().close();
        }
    }

    @Test
    @Order(1)
    public void testCreateStudent() {
        Student student = new Student("test@fpt.edu.vn", "123", "Test", "User", 8.0);
        Book book = new Book("Uncle Bob", "ISBN-111", "Clean Code");
        student.addBook(book);

        studentService.save(student);

        // ID must be generated after save
        assertNotNull(student.getId(), "Student ID should not be null after saving");
        testStudentId = student.getId();
    }

    @Test
    @Order(2)
    public void testReadStudent() {
        assertNotNull(testStudentId, "Test Student ID should be available");
        Student student = studentService.findById(testStudentId);
        
        assertNotNull(student, "Student should be found by ID");
        assertEquals("test@fpt.edu.vn", student.getEmail());
        assertFalse(student.getBooks().isEmpty(), "Student should have books assigned");
    }

    @Test
    @Order(3)
    public void testUpdateStudent() {
        Student student = studentService.findById(testStudentId);
        assertNotNull(student);
        
        student.setMarks(9.5);
        studentService.update(student);

        Student updatedStudent = studentService.findById(testStudentId);
        assertEquals(9.5, updatedStudent.getMarks(), "Marks should be updated to 9.5");
    }

    @Test
    @Order(4)
    public void testReadAllStudents() {
        List<Student> students = studentService.findAll();
        assertNotNull(students, "Student list should not be null");
        assertTrue(students.size() > 0, "Student list should contain at least 1 student");
    }

    @Test
    @Order(5)
    public void testDeleteStudent() {
        studentService.delete(testStudentId);
        
        Student deletedStudent = studentService.findById(testStudentId);
        assertNull(deletedStudent, "Student should be null after deletion");
    }
}
