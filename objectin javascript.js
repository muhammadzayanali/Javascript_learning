const variable={a:10,b:20,c:30};
let a="";
for(let [key, value] of Object.entries(variable)){
a+=key+value;
}
console.log(a);
// console.log(variable);
