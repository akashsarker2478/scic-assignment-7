//Problem 7: Find Even Numbers in an Array
function getEvenNumbers(arr) {
    let even = [];
    for (let num of arr) {
        if (num % 2 === 0) {
            even.push(num);
        }
    }
    return even;
}
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]