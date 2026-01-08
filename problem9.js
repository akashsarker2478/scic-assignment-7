//Problem 9: Find the Factorial of a Number (using loop)
function factorial(n) {
    if (n < 0) return "Negative not allowed";
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(5)); // 120