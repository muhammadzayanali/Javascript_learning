// Reverse a string
const reverseStr = (vari) => typeof vari === 'string' ? vari.split("").reverse().join("") : "Invalid input: expected a string";
console.log(reverseStr("hello world"));

// Count the total number of characters in a string
const countVar = (vari) => {
    let counts = {};
    for (let char of vari) counts[char] = (counts[char] || 0) + 1;
    return counts;
};
console.log(countVar("aaba"));

// Reverse an integer, convert to binary, and back to decimal
const test = (n) => parseInt(n.toString(2).split("").reverse().join(""), 2);
console.log(test(100));

// Count occurrences of a substring in a string
const checkSubstr = (vari, sub) => {
    let i = 0;
    for (let j = 0; (j = vari.indexOf(sub, j)) !== -1; j += sub.length) i++;
    return i;
};
console.log(checkSubstr("hello world", "world"));
console.log(checkSubstr("hello world world", "world"));
console.log(checkSubstr("hello world world world world", "world"));

// Chop a string into parts of specified length
const stringChop = (vari, val) => {
    if (val === undefined) return [vari];
    let result = [];
    for (let i = 0; i < vari.length; i += val) result.push(vari.substr(i, val));
    return result;
};
console.log(stringChop("hello world", 3));
console.log(stringChop("hello world"));

// Truncate a string
const textTruncate = (vari, length = Math.floor(vari.length / 2), end = ".") =>
    vari.length > length ? vari.substring(0, length - end.length) + end : vari;
console.log(textTruncate("hello world", 6, ".."));

// Humanize a number
const humanizeFormat = (vari) => {
    if (vari % 100 >= 11 && vari % 100 <= 13) return vari + "th";
    switch (vari % 10) {
        case 1: return vari + "st";
        case 2: return vari + "nd";
        case 3: return vari + "rd";
        default: return vari + "th";
    }
};
console.log(humanizeFormat(121));

// Repeat a string
const repeatStr = (vari, val) => vari.repeat(val);
console.log(repeatStr("hi", 100));

// Uncamelize a string
const unCamelize = (vari, val = " ") => vari.replace(/([A-Z])/g, val + "$1").toLowerCase();
console.log(unCamelize("helloWorld"));
console.log(unCamelize("helloWorldAll", "-"));

// Convert to camel case
const toCamelCase = (vari) => vari.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join("");
console.log(toCamelCase("hello world"));
console.log(toCamelCase("helloworld1"));

// Swap case
const swapCase = (vari) => vari.split("").map(char => char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase()).join("");
console.log(swapCase("aA"));

// Capitalize first letter of each word
const capitalizeWords = (vari) => vari.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
console.log(capitalizeWords("hello world"));

// Capitalize first letter
const capitalizeFirst = (vari) => vari.charAt(0).toUpperCase() + vari.slice(1);
console.log(capitalizeFirst("hello world"));

// Replace spaces with dashes and convert to lowercase
const kebabCase = (vari) => vari.toLowerCase().replace(/ /g, "-");
console.log(kebabCase("Hello world"));

// Hide part of an email
const hideEmail = (vari) => {
    const [user, domain] = vari.split("@");
    const hidden = user.substring(0, Math.floor(user.length / 2)) + "...";
    return hidden + "@" + domain;
};
console.log(hideEmail("superman@gmail.com"));

// Abbreviate a name
const abbreviate = (vari) => {
    const [first, last] = vari.split(" ");
    return first + " " + last.charAt(0) + ".";
};
console.log(abbreviate("hello world"));

// Slice a string
const cutStr = (vari, val) => vari.slice(0, val);
console.log(cutStr("robin singh", 4));

// Split a string into words
const splitWords = (vari) => vari.split(" ");
console.log(splitWords("hello world"));

// Split a string into characters
const splitChars = (vari) => vari.split("");
console.log(splitChars("hello world"));

// Check if a string is empty
const isEmpty = (vari) => vari.trim().length === 0;
console.log(isEmpty(" "));
console.log(isEmpty("abc"));

// Check if a variable is a string
const isString = (vari) => typeof vari === "string";
console.log(isString("hello world"));

// Check if a string is a palindrome
const isPalindrome = (vari) => vari === vari.split("").reverse().join("");
console.log(isPalindrome("madam"));
