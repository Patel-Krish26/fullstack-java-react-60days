import java.util.*;

// This is a comment - Java ignores everything after //
public class Calculator {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        // Step 2: Ask user to enter first number
        System.out.print("Enter first number: ");
        int a = sc.nextInt(); // take integer input

        System.out.print("Enter first Age: ");
        int b = sc.nextInt(); // take integer input

        sc.nextLine(); // consume the leftover newline

        System.out.println("Enter you Name");
        String c = sc.nextLine();

        System.out.println("hello my self " + c + " I am " + b + "year old");

            if(a>b){
                System.out.println("a is greater thamn b");
            }
            else System.out.println("a is not greater thamn b");

    }
}