// 1) fizz buzz

// function fizz_buzz(num){
//     if ( num %3 ==0 && num %5 ==0){
//         console.log("fizzbuzz");
//         return;
//     }

//     else if ( num % 3 ==0 ){
//         console.log("fizz");
//     }
//     else if( num % 5 == 0){
//         console.log("buzz");
//     }
    
//     else{
//         console.log(num);
//     }
// }

// for (let i=1; i<=10 ; i++){
//     fizz_buzz(i);
// }




//2) palidrome
// function palindrome(str){
//     let rev = "";
//     for ( let i= str.length-1; i>=0; i--){
//         rev += str[i];
//     }

//     if (rev === str){
//         return true;
//     }
//     else {
//         return false;
//     }
// }

// let str = "hello";
// console.log(palindrome(str));




//3) remove duplicates 

// let dup = function (arr){
//     let res = [];

//     for ( let i=0; i< arr.length; i++ ){
//         if ( !res.includes(arr[i])){
//             res.push(arr[i]);
//         }
//     }
//     return res;
// }

// let arr = [1,2,2,3,1,4,5];
// console.log(dup(arr));




//4) missing no
// let res = (arr) =>{
//     let max = Math.max(...arr);

//     let sum =0;
//     for( let i=0; i<=max ; i++){
//         sum += i;
//     }

//     let sum2=0;
//     for ( let i of arr){
//         sum2 += i;
//     }

//     return sum - sum2;
// }

// const arr = [1,2,3,4,6];
// console.log(res(arr));




//5) count vowels
// let vowels = ['a' ,'e', 'i', 'o', 'u'];

// function count_vowels(str){
//     let count =0;
//     let new_str = str.toLowerCase();

//     for (let i=0; i<str.length; i++){
//         if ( vowels.includes(new_str[i])){
//             count++;
//         }
//     }
//     return count;
// }
// let str = "javascript";
// console.log("count of vowels : ", count_vowels(str));




//6) second largest
// function secondLargest(arr) {
//     let largest = -Infinity;
//     let second = -Infinity;

//     for (let num of arr) {
//         if (num > largest) {
//             second = largest;
//             largest = num;
//         } else if (num > second && num !== largest) {
//             second = num;
//         }
//     }
//     return second;
// }
// console.log(secondLargest([5, 2, 8, 1, 7]));   
// console.log(secondLargest([10, 10, 8, 5]));  




//7) capitalize words
// function capitalize(str){
//     return str.split(" ").map((word) => 
//         word.charAt(0).toUpperCase() + word.slice(1)
//     ).join(" ");
// }

// console.log(capitalize("hello world"))



//8) count no of pos , neg and 0
// function countNumbers(arr) {
//     let count = {  //object
//         positive: 0,
//         negative: 0,
//         zero: 0
//     };
//     for (let num of arr) {
//         if (num > 0) {
//             count.positive++;
//         } else if (num < 0) {
//             count.negative++;
//         } else {
//             count.zero++;
//         }
//     }
//     return count;
// }
// console.log(countNumbers([3, 1, 0, 5, -7, 0]));




//9) valid anagram 
// const arr = new Array(26).fill(0);
// const char1 = 'a';

// function anagram(str1, str2){
//     if (str1.length !== str2.length)
//     {   console.log("not an anagram")
//         return;
//     }
//     for (let i=0 ; i<str1.length; i++){
//         arr[str1.charCodeAt(i) -  char1.charCodeAt(0) ] += 1 ;
//     }
//     for (let i=0 ; i<str2.length; i++){
//         arr[ str2.charCodeAt(i) - char1.charCodeAt(0) ] -= 1 ;
//     }
//     for ( let j of arr){
//         if ( j !== 0){
//             console.log("not valid anagram");
//             return;
//         }
//     }
//     console.log("Valid anagram");
// }
// anagram ( "heart", "earth");




//10) first non repeating char 
function non_repeat(str){
    const map = new Map();
    for ( let ch of str){
    if ( map.has(ch))
        map.set ( ch, map.get(ch) + 1); // get present value in map and increment
    else{
        map.set(ch, 1);
     }
    }

    for( let s of str){
        if ( map.get(s) === 1){
            return s;
        }
    }
     return null;
}
console.log(non_repeat("aabbcdde"));
console.log(non_repeat("aabbcc"));

