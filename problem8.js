//Problem 8: Capitalize First Letter of Each Word
function capitalizeWords(sentence) {
    let words = sentence.split(" ");
    let capitalized = [];
    
    for (let word of words) {
        if (word.length > 0) {
            capitalized.push(word[0].toUpperCase() + word.slice(1));
        }
    }
    return capitalized.join(" ");
}
console.log(capitalizeWords("hello world")); // "Hello World"