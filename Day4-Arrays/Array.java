import java.util.*;

public class Array{
	public static void main(String[] args){

		Scanner sc = new Scanner(System.in);

		/**
		int n = sc.nextInt();
		int[] a = new int[n];
		int count = 0;

		for(int i = 0; i< a.length; i++){
			a[i] = sc.nextInt();
			
		}
		for(int i = 1; i< a.length; i+=2){
			if(a[i] % 2 == 0){
				count++;
			}
			
		}
		System.out.println(count);

		//int u = sc.nextInt();
		int n = sc.nextInt();
		int[] a = new int[n];
		int sum = 0;
		for(int i = 0; i< a.length; i++){
			a[i] = sc.nextInt();


		}
		for(int i = 0; i< a.length; i++){
			System.out.print(a[i]);
			//sum = sum + a[i];

		}
		System.out.println(Arrays.toString(a));

					//Arrays.sort(a);
//System.out.print(sum);

		**/

		System.out.println("=== Day 4: Array Operations ===");
        System.out.println("1. Store 5 numbers and find Max & Min");
        System.out.println("2. Reverse an Array");
        System.out.println("3. Search a number in Array");
        System.out.print("Enter your choice (1-3): ");

        int choice = sc.nextInt();

        if (choice == 1) {
            // Option 1: Find Max and Min
            int[] numbers = new int[5];   // Create array of size 5

            System.out.println("Enter 5 numbers:");

            // Fill the array using loop
            for (int i = 0; i < 5; i++) {
                System.out.print("Enter number " + (i + 1) + ": ");
                numbers[i] = sc.nextInt();
            }

            int max = numbers[0];
            int min = numbers[0];

            // Find max and min
            for (int i = 1; i < 5; i++) {
                if (numbers[i] > max) {
                    max = numbers[i];
                }
                if (numbers[i] < min) {
                    min = numbers[i];
                }
            }

            System.out.println("Maximum number = " + max);
            System.out.println("Minimum number = " + min);

        } 
        else if (choice == 2) {
            // Option 2: Reverse Array
            System.out.print("How many numbers do you want? ");
            int size = sc.nextInt();

            int[] arr = new int[size];

            System.out.println("Enter " + size + " numbers:");
            for (int i = 0; i < size; i++) {
                arr[i] = sc.nextInt();
            }

            System.out.println("Original Array:");
            for (int num : arr) {
                System.out.print(num + " ");
            }
            System.out.println();

            // Reverse logic
            System.out.println("Reversed Array:");
            for (int i = size - 1; i >= 0; i--) {
                System.out.print(arr[i] + " ");
            }
            System.out.println();

        } 
        else if (choice == 3) {
            // Option 3: Search in Array
            int[] numbers = {10, 25, 67, 89, 34, 12, 90};  // Hardcoded array

            System.out.print("Enter number to search: ");
            int search = sc.nextInt();

            boolean found = false;

            for (int i = 0; i < numbers.length; i++) {
                if (numbers[i] == search) {
                    System.out.println("Found at position " + (i + 1));
                    found = true;
                    break;   // Stop loop once found
                }
            }

            if (!found) {
                System.out.println("Number not found in array!");
            }
        } 
        else {
            System.out.println("Invalid choice!");
        }

	}
}