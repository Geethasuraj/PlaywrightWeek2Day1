//Example1 -Given a string s consisting of words and spaces, return the length of the last word in the string.
let a = "Hello World!"
a = a.trim();
let words = a.split(" ")
let lastWord = words[words.length-1]
console.log(lastWord.length);

//Example2: 
let b = " fly me to the moon "
b = b.trim();
let words1 = b.split (" ")
let lastword1 = words1[words1.length-1]
console.log(lastword1.length);

//Example3:
function isAnagram(str1,str2){
    if (str1.length !== str2.length){
    return false
    }
    const sort1 = str1.split("").sort().join("");
    const sort2 = str2.split("").sort().join("");
    return sort1 === sort2;
}
console.log((isAnagram("listen","silent")));
console.log((isAnagram("hello","world")));
