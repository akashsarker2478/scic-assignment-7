//Problem 6: Sum of All Numbers in an Array
function sumOfArray(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
}
console.log(sumOfArray([1, 2, 3, 4])); // 10