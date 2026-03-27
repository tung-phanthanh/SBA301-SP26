package vn.edu.fpt.lab7;

import vn.edu.fpt.lab7.entity.Book;
import vn.edu.fpt.lab7.entity.Student;
import vn.edu.fpt.lab7.service.IStudentService;
import vn.edu.fpt.lab7.service.StudentService;
import vn.edu.fpt.lab7.util.HibernateUtil;

import java.util.List;

public class MainApp {

    public static void main(String[] args) {
        System.out.println("Starting Lab 7 Hibernate Application...");

        IStudentService studentService = new StudentService();

        try {
            // 1. Create a Student with Books
            Student newStudent = new Student("he191176@fpt.edu.vn", "password123", "Nguyen", "Van A", 9.5);
            Book book1 = new Book("Author 1", "ISBN-001", "Java Programming");
            Book book2 = new Book("Author 2", "ISBN-002", "Hibernate in Action");
            
            newStudent.addBook(book1);
            newStudent.addBook(book2);
            
            System.out.println("=> [CREATE] Saving new student to DB...");
            studentService.save(newStudent);
            Long savedId = newStudent.getId();
            System.out.println("Student saved with ID: " + savedId);

            // 2. Read Student
            System.out.println("\n=> [READ] Fetching student from DB...");
            Student fetchStudent = studentService.findById(savedId);
            if (fetchStudent != null) {
                System.out.println("Fetched Student: " + fetchStudent.getFirstName() + " " + fetchStudent.getLastName());
                System.out.println("Books borrowed:");
                for (Book b : fetchStudent.getBooks()) {
                    System.out.println(" - " + b.getTitle() + " by " + b.getAuthor());
                }
            }

            // 3. Update Student
            System.out.println("\n=> [UPDATE] Updating student details...");
            if (fetchStudent != null) {
                fetchStudent.setMarks(10.0);
                studentService.update(fetchStudent);
                System.out.println("Student marks updated to: " + fetchStudent.getMarks());
            }

            // 4. Read All Students
            System.out.println("\n=> [READ ALL] Fetching all students...");
            List<Student> allStudents = studentService.findAll();
            for (Student s : allStudents) {
                System.out.println("Student ID: " + s.getId() + ", Name: " + s.getFirstName());
            }

            // 5. Delete Student
            System.out.println("\n=> [DELETE] Deleting student ID: " + savedId);
            studentService.delete(savedId);
            System.out.println("Student deleted successfully.");

        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            // Clean up resources cleanly upon app exit
            System.out.println("\nClosing SessionFactory...");
            if (HibernateUtil.getSessionFactory() != null) {
                HibernateUtil.getSessionFactory().close();
            }
            System.out.println("Application exited.");
        }
    }
}
