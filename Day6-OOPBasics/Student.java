public class Student {

    String name;
    int rollNumber;
    int marks;
    String grade;


    public Student() {
        System.out.println("Default constructor called - Student object created");
    }

    public Student(String studentName, int roll, int studentMarks) {
        this.name = studentName;     
        this.rollNumber = roll;
        this.marks = studentMarks;
        this.grade = calculateGrade();  
    }


    public String calculateGrade() {
        if (marks >= 90) return "A+";
        else if (marks >= 80) return "A";
        else if (marks >= 70) return "B";
        else if (marks >= 60) return "C";
        else return "F";
    }

    public void displayInfo() {
        System.out.println("=================================");
        System.out.println("Student Name     : " + name);
        System.out.println("Roll Number      : " + rollNumber);
        System.out.println("Marks            : " + marks);
        System.out.println("Grade            : " + grade);
        System.out.println("=================================");
    }

    public void updateMarks(int newMarks) {
        if (newMarks >= 0 && newMarks <= 100) {
            this.marks = newMarks;
            this.grade = calculateGrade();   
            System.out.println("Marks updated successfully!");
        } else {
            System.out.println("Error: Marks should be between 0 and 100");
        }
    }

    public static void main(String[] args) {

        java.util.Scanner sc = new java.util.Scanner(System.in);

        System.out.println("=== DAY 6: Student Management System (OOP) ===");

        System.out.print("Enter student name: ");
        String name = sc.nextLine();

        System.out.print("Enter roll number: ");
        int roll = sc.nextInt();

        System.out.print("Enter marks (0-100): ");
        int marks = sc.nextInt();

        Student s1 = new Student(name, roll, marks);

        s1.displayInfo();   

        System.out.print("\nDo you want to update marks? (1=Yes / 0=No): ");
        int choice = sc.nextInt();

        if (choice == 1) {
            System.out.print("Enter new marks: ");
            int newMarks = sc.nextInt();
            s1.updateMarks(newMarks);
            s1.displayInfo();  
        }

        sc.close();
    }
}