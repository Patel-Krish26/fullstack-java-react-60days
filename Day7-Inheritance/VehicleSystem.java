// DAY 7: Inheritance + Method Overriding
// Real industry pattern used in Spring Boot (Base Entity, Common Service logic)

class Vehicle {                    // Parent / Base Class

    String brand;
    String model;
    int year;

    // Parent Constructor
    public Vehicle(String brand, String model, int year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }

    // Method that will be overridden by child classes
    public void startEngine() {
        System.out.println("Vehicle engine started");
    }

    public void displayInfo() {
        System.out.println("Brand : " + brand);
        System.out.println("Model : " + model);
        System.out.println("Year  : " + year);
    }
}

// Child Class 1 - Car inherits from Vehicle
class Car extends Vehicle {

    int numberOfDoors;

    // Constructor calling parent constructor using super()
    public Car(String brand, String model, int year, int doors) {
        super(brand, model, year);        // Must be first line
        this.numberOfDoors = doors;
    }

    // Method Overriding - Same method name as parent but different behavior
    @Override
    public void startEngine() {
        System.out.println("Car engine started with key/remote");
    }

    public void displayInfo() {
        super.displayInfo();              // Call parent's method
        System.out.println("Doors : " + numberOfDoors);
        System.out.println("Type  : Car");
    }
}

// Child Class 2 - Bike inherits from Vehicle
class Bike extends Vehicle {

    boolean hasGear;

    public Bike(String brand, String model, int year, boolean gear) {
        super(brand, model, year);
        this.hasGear = gear;
    }
    
    @Override
    public void startEngine() {
        super.startEngine();
        System.out.println("Bike engine started with kick/self start");
    }

    public void displayInfo() {
        super.displayInfo();
        System.out.println("Has Gear : " + hasGear);
        System.out.println("Type     : Bike");
    }
}

// Main Class
public class VehicleSystem {

    public static void main(String[] args) {

        java.util.Scanner sc = new java.util.Scanner(System.in);

        System.out.println("=== DAY 7: Vehicle Management System (Inheritance) ===");

        System.out.println("\n--- Creating a Car ---");
        Car myCar = new Car("Toyota", "Fortuner", 2024, 4);
        myCar.startEngine();
        myCar.displayInfo();

        System.out.println("\n--- Creating a Bike ---");
        Bike myBike = new Bike("Honda", "Shine", 2023, true);
        myBike.startEngine();
        myBike.displayInfo();

        // Polymorphism Example (Very Important for Spring Boot)
        System.out.println("\n=== Polymorphism Demo ===");
        Vehicle v1 = new Car("Hyundai", "Creta", 2025, 4);   // Parent reference, Child object
        Vehicle v2 = new Bike("TVS", "Apache", 2024, true);

        v1.startEngine();   // Calls Car's version
        v2.startEngine();   // Calls Bike's version

        v1.displayInfo();

                System.out.println("testing");
                                System.out.println(v1);

        sc.close();


    }
}





/**

parent vehicle

@Override
public String toString() {
    return "Brand: " + brand +
           ", Model: " + model +
           ", Year: " + year;
}


car class

@Override
public String toString() {
    return super.toString() +
           ", Doors: " + numberOfDoors +
           ", Type: Car";
}


bike ckass

@Override
public String toString() {
    return super.toString() +
           ", Has Gear: " + hasGear +
           ", Type: Bike";
}





this is for                                  print sop(v1) bcz inasted og this output is car@234567 which is not in valid format 
**/