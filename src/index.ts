
import { createInterface } from "readline";

// Interface
interface Tour {
    name: string;
    price: number;
    description?: string;
}

// Tour data
const tours: Tour[] = [
    {
        name: "City Tour",
        price: 5000,
        description: "Explore the city"
    },
    {
        name: "Beach Tour",
        price: 8000,
        description: "Enjoy the beach"
    },
    {
        name: "Mountain Tour",
        price: 12000,
        description: "Explore the mountains"
    }
];

// Calculate tour price
function calculatePrice(tour: Tour, people: number): number {
    if (!Number.isInteger(people) || people <= 0) {
        throw new Error("Number of people must be a positive integer");
    }

    const total = tour.price * people;

    if (people >= 5) {
        return total * 0.9;
    }

    return total;
}

// Helper function for user input
function askQuestion(
    rl: ReturnType<typeof createInterface>,
    question: string
): Promise<string> {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

// Main function
async function main(): Promise<void> {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout
    });

    try {
        // Display available tours
        console.log("\nAvailable Tours:");

        tours.forEach((tour, index) => {
            console.log(
                `${index + 1}. ${tour.name} - Rs. ${tour.price}`
            );
        });

        // Get tour selection
        const selection = await askQuestion(
            rl,
            "\nSelect a tour (1-3): "
        );

        const tourIndex = Number(selection);

        if (
            !Number.isInteger(tourIndex) ||
            tourIndex < 1 ||
            tourIndex > tours.length
        ) {
            throw new Error("Invalid tour selection");
        }

        const selectedTour = tours[tourIndex - 1];

        if (!selectedTour) {
            throw new Error("Selected tour not found");
        }

        // Get number of people
        const peopleInput = await askQuestion(
            rl,
            "Enter number of people: "
        );

        const people = Number(peopleInput);

        // Calculate price
        const finalPrice = calculatePrice(
            selectedTour,
            people
        );

        const originalPrice = selectedTour.price * people;
        const discount = originalPrice - finalPrice;

        // Display booking summary
        console.log("\n\n----- Booking Summary -----");
        console.log(`Tour: ${selectedTour.name}`);
        console.log(`Price per person: Rs. ${selectedTour.price}`);
        console.log(`Number of people: ${people}`);
        console.log(`Original Price: Rs. ${originalPrice}`);
        console.log(`Discount: Rs. ${discount}`);
        console.log(`Final Price: Rs. ${finalPrice}`);
        console.log("\n Thank you for bokking with us.\n\n");

    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error("\nError:", error.message);
        } else {
            console.error("\nAn unknown error occurred");
        }
    } finally {
        rl.close();
    }
}

main();
