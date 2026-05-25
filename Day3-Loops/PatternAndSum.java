import java.util.*;

public class PatternAndSum {

    public static void main(String[] args) {
    
       
    /**
    reverse a number -1

    Scanner sc = new Scanner(System.in);
       // sc.nextLine();
        String a = sc.nextLine();
        int n = a.length();
        String rev ="";
        for(int i = n-1; i >= 0; i--){
            rev = rev + a.charAt(i);  // take one character
            
        }
        int h = Integer.parseInt(rev);
    System.out.print(h);


    -2
    import java.util.*;

public class PatternAndSum {

    public static void main(String[] args) {
    
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number: ");
        int num = sc.nextInt();

        int rev = 0;

        while (num > 0) {
            int digit = num % 10;   // get last digit
            rev = rev * 10 + digit; // build reversed number
            num = num / 10;         // remove last digit
        }

        System.out.println("Reversed: " + rev);
    }
}


-3

        Scanner sc = new Scanner(System.in);
        String a = sc.nextLine();
        String b = new StringBuilder(a).reverse().toString();
        System.out.print(Integer.parseInt(b));


        Scanner sc = new Scanner(System.in);


    System.out.println("=== Day 3: Loops Practice ===");
        System.out.println("1. Print Star Pattern");
        System.out.println("2. Print Number Pattern");
        System.out.println("3. Sum of First N Numbers (using for loop)");
        System.out.println("4. Sum of First N Numbers (using while loop)");
        System.out.print("5.Print all even numbers from 1 to 50: ");

        System.out.print("Enter your choice (1-4): ");

        int choice = sc.nextInt();

        if (choice == 1) {
            // Star Pattern (Right Triangle)
            System.out.print("Enter number of rows: ");
            int rows = sc.nextInt();

            // Outer loop - controls rows
            for (int i = 1; i <= rows; i++) {
                // Inner loop - prints stars in each row
                for (int j = 1; j <= i; j++) {
                    System.out.print("* ");
                }
                System.out.println();   // Move to next line after each row
            }

        } 
        else if (choice == 2) {
            // Number Pattern
            System.out.print("Enter number of rows: ");
            int rows = sc.nextInt();

            for (int i = 1; i <= rows; i++) {
                for (int j = 1; j <= i; j++) {
                    System.out.print(j + " ");
                }
                System.out.println();
            }
        } 
        else if (choice == 3) {
            // Sum using for loop
            System.out.print("Enter a number N: ");
            int n = sc.nextInt();
            int sum = 0;

            for (int i = 1; i <= n; i++) {
                sum = sum + i;     // Add current number to sum
            }

            System.out.println("Sum of first " + n + " numbers using for loop = " + sum);
        } 
        else if (choice == 4) {
            // Sum using while loop
            System.out.print("Enter a number N: ");
            int n = sc.nextInt();
            int sum = 0;
            int i = 1;

            while (i <= n) {
                sum = sum + i;
                i++;               // Important: increase i, otherwise infinite loop
            }

            System.out.println("Sum of first " + n + " numbers using while loop = " + sum);
        } 

        else if (choice == 5){
            int n = sc.nextInt();
            for(int i = 1; i <= n; i++){
                if (i % 2 == 0){
                    System.out.println(i);
                }
            }
        }

        else {
            System.out.println("Invalid choice!");
        }


    **/



    Scanner sc = new Scanner(System.in);

    int a = sc.nextInt();
    int fact = 1;
    for(int i = 1; i <=a; i++){
        fact = fact* i;

    }
    System.out.print(fact);



    }
}