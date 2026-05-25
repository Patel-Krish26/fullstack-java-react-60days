import java.util.*;

public class MenuCalculator{
	public static void main(String[] args){



/**		System.out.println("=== Simple Calculator ===");
        System.out.println("1. Addition");
        System.out.println("2. Subtraction");
        System.out.println("3. Multiplication");
        System.out.println("4. Division");
        System.out.println("0. Exit");

        System.out.print("Enter your choice (1-4 or 0): ");
        int choice = sc.nextInt();

        if (choice == 0 ){
            System.out.println("Zero is not valid input");
            return;
        }

        System.out.print("Enter first number: ");
        int num1 = sc.nextInt();

        System.out.print("Enter second number: ");
        int num2 = sc.nextInt();

        int result = 0;   // We will store answer here

        // Using if-else to decide what operation to do
        if (choice == 1) {
            result = num1 + num2;
            System.out.println("Addition result: " + result);
        } 
        else if (choice == 2) {
            result = num1 - num2;
            System.out.println("Subtraction result: " + result);
        } 
        else if (choice == 3) {
            result = num1 * num2;
            System.out.println("Multiplication result: " + result);
        } 
        else if (choice == 4) {
            if (num2 == 0) {   // Prevent division by zero error
                System.out.println("Error: Cannot divide by zero!");
            } else {
                result = num1 / num2;
                System.out.println("Division result: " + result);
            }
        } 
        else {
            System.out.println("Invalid choice! Please enter 1, 2, 3, 4 or 0.");
        }**/

            System.out.println("Enter a number to give ");

        		Scanner sc = new Scanner(System.in);

                int day = sc.nextInt();

                switch(day) {
                    case 1:
                        System.out.println("Monday");
                        break;
                    case 2:
                        System.out.println("Tuesday");
                        break;
                    case 3:
                        System.out.println("Wednesday");
                        break;
                     case 4:
                        System.out.println("Thursday");
                        break;
                     case 5:
                        System.out.println("Friday");
                        break;
                     case 6:
                        System.out.println("Saturday");
                        break;
                     case 7:
                        System.out.println("Sunday");
                        break;
                    default:
                        System.out.println("Invalid day");
                }
	}
}