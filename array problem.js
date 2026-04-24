



//p13 this code is used to remove the user requried value from array

// function remove_array_element(arr, val) {
//     return arr.filter(item => item !== val);
// }
// console.log(remove_array_element([2, 5, 9, 6], 5)); 



//p12 this code is used to find the permutation of the given array

// function getper(arr){
//     let result=[];
//     if(arr.length === 1){
//         return [arr];
//     }
//     for(let i=0;i<arr.length;i++){
//         let current=arr[i];
//         let remaining = arr.slice(0, i).concat(arr.slice(i + 1));
//         let remainingPermutations =getper(remaining);
//         for(let perm of remainingPermutations ){
//             result.push([current, ...perm]);
//         }
//     }
//     return result;
// }
// let testData1 = [1, 33, 5];
// let testData2 = [1, 3, 5, 7];
// let testData3 = [2, 4];

// console.log(getper(testData1));
// console.log(getper(testData2));
// console.log(getper(testData3));


// p11 this code return the true if their is all number are prime otherwise false

// function findthefactorchain(arr) {
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] % 3 !== 0) {
//             return false;
//         }
//         return true;
//     }
// }
// console.log(findthefactorchain([1, 2, 5, 7]));


//p10 this return the sum of the string number or normal number

// function arra(arr){
//     var total=0;
//     for(var i = 0 ; i <= arr.length ; i++){
//         if(typeof arr[i]==="number"){
//             total=total+arr[i];
//         }
//     }
//     return total;
// }
// console.log(arra([2, "11", 3, "a2", false, 5, 7, 1]));

//p9 this function is used to find the factor chain array

// function findthefactorchain(arr) {
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] % arr[i - 1] !== 0) {
//             return false;
//         }
//         return true;
//     }
// }
// console.log(findthefactorchain([2, 4, 8, 16]));


//p8 this code will provide the index where we find the NaN

// function findnan(arr) {
//     return arr.map(function (element, index) {
//         return Number.isNaN(element) ? index : -1;
//     }).filter(function (index) {
//         return index !== -1;
//     });
// }
// console.log(findnan([2, NaN, 8, 16, 32, NaN]));

//p7 this code is used to display the number of the sub array in this array

// function arra(arr){
//     const sub = arr.filter(element=>Array.isArray(element));
//     return sub.length;
// }
// console.log(arra([1,2,[3,4],5,[3,4]]));

//p6 this code remove the sub array and display the sepearte array

// function arra(arr) {
//     return arr.filter(element => !Array.isArray(element));
// }

// console.log(arra([1, 2, [3, 4], 5]));

//p5 this functtion will put the - between two even number

// function putdash(num){
//    const str=num.toString();
//    let a="";
//    for(let i=0;i<str.length;i++){
//     a+=str[i];
//     if(i<str.length-1 && str[i]%2===0 && str[i+1]%2===0){
//         a+="-";
//     }
//    }
//    return a;
// }
// console.log(putdash(25468));



//p4 this fumction return the array to string

// function arrtostr(arr){
//     return arr.toString();
// }
// console.log(arrtostr([1,2,3,4]));

//p3 this code display the second last element of the array

// function lastele(arr){
//     return arr.length-1;
// }
// console.log(lastele([1,2,3,4]));


//p2 this code return the first element of the array

// function firstele(arr){
//     return arr.at(0);
// }
// console.log(firstele([[],1,2,3]));

//p1 this code display thainsthis is array or not

// function checkarr(arr) {
//     return Array.isArray(arr);
// }

// console.log(checkarr([1, 2, 3]));
// console.log(checkarr("not an array"));