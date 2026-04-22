// Function to calculate average of numbers in an array
function calculateAverage(numbers) {
    
    // Check if array is empty
    if (!numbers || numbers.length === 0) {
        return 0;
    }

    // Use reduce for better readability
    const sum = numbers.reduce((total, num) => total + num, 0);

    return sum / numbers.length;
}