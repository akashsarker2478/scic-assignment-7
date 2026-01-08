//Problem 3: Check for Palindrome
function palindrome(str) {
    str = str.toLowerCase(); 
    let left = 0;
    let right = str.length - 1;
    
    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}
console.log(palindrome("madam")); // true
console.log(palindrome("hello")); // false
