// Dummy array for testing purposes (As shown in Screenshot 2026-06-09 194216.png)
const sampleArray = [4, 8, 2, 11, 6, 7, 10];

// 1. Regular Function: To find the maximum number in the array
function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// 2. Arrow Function: To calculate the sum of all elements in the array
const calculateSum = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
};

// 3. Anonymous Function: To count the number of odd numbers in the array
const countOddNumbers = function(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            count++;
        }
    }
    return count;
};

// --- Displaying the results to the user on Console.log ---
console.log("Ex Array:-", sampleArray);
console.log("Maximum number:", findMax(sampleArray));
console.log("Sum of all elements:", calculateSum(sampleArray));
console.log("Count of odd numbers:", countOddNumbers(sampleArray));