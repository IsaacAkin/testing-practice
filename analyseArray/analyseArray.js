export default function analyseArray(arr) {
    // returns the average, smallest/largest number and length of the array
    const calculateAverage = (array) => {
        const length = array.length;
        const sum = array.reduce((sum, current) => sum + current); // sum of array

        return Math.round(sum / length);
    }
    
    const findMin = (array) => {
        return Math.min(...array);
    }
    
    const findMax = (array) => {
        return Math.max(...array);
    }
    
    const calculateLength = (array) => {
        return array.length;
    }

    const average = calculateAverage(arr);
    const min = findMin(arr);
    const max = findMax(arr);
    const length = calculateLength(arr);

    return { average, min, max, length };
}