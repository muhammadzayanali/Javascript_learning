
function greet(name, callback) {
    console.log("Hello, " + name);
    callback();
}
greet("Alice", () => console.log("Goodbye, Alice!"));


// function cal(callback){
//     setTimeout(callback,3000);
// }
// function print(){
//     console.log("hello");
// }
// cal(print);

//in this code we convert the callabck function to the promise function

// function callbackfun(arg1,arg2,callback){
//     setTimeout(()=>{
//         const result=arg1+arg2;;
//         if(result%2==0){
//             callback(null,result);
//         }
//         else{
//             callback(new Error('result is the odd'));
//         }
//     },2000);
// }
// function promisefunction(arg1,arg2){
//     return new Promise((resolve ,reject)=>{
//         callbackfun(arg1,arg2,(error,result)=>{
//             if(error){
//             reject(error);
//             }
//             else{
//                 resolve(result);
//             }
//         });
//     });
// }
// promisefunction(2, 3)
//   .then(result => {
//     console.log('Result:', result);
//   })
//   .catch(error => {
//     console.log('Error:', error.message);
//   });


//p1 in this code we display the massage using the aysnc/await

// async function fetchData() {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         reject("Error fetching data");
//       }, 2000);
//     });
//   }
  
//   async function getData() {
//     try {
//       console.log("Fetching data...");
//       const result = await fetchData();  
//       console.log(result);
//     } catch (error) {
//       console.error(error);
//     }
//   }
  
//   getData();
  


