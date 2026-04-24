

function reverse_str(vari){
        if (typeof vari !== 'string') {
            return "Invalid input: expected a string";
        }
    return vari.split("").reverse().join("");
}
console.log(reverse_str("hello world"));

// p20 this code is used to count the total number of the alphabet

function count_var(vari) {
    let counts = {};
    for (let char of vari) {
        counts[char] = (counts[char] || 0) + 1;
    }
    return counts;
}

console.log(count_var("aaba"));


//p-19 this code is used to reverse the integer into the reverse form of it and then it return the converted form of the binary of that into the decimal

function test(n){
    return parseInt(n.toString(2).split("").reverse().join(""),2);
}
console.log(test(100));


//p18 this code check the number of the string in the string

function check_substr(vari,sub){
    let i=0;
    for(let j=0;(j = vari.indexOf(sub,j)) !== -1;j+=sub.length){
            i+=1;
        }
    return i;
}
console.log(check_substr("hello world","world"));
console.log(check_substr("hello world world","world"));
console.log(check_substr("hello world world world world","world"));


//p17 this code is used to chop the string into the user required range and the 

function string_chop(vari,val){
    if (val === undefined) {
        return [vari];
    }
    let result = [];
    for (let i = 0; i < vari.length; i += val) {
        result.push(vari.substr(i, i + val));
    }
    return result;
}
console.log(string_chop("hello world",3));
console.log(string_chop("hello world"));


//p16 this code is used to hide the half of the string or half the string according to the user

function text_truncate(vari,length,end)
{
    if(length==null){
        length=Math.floor(vari.length/2);
    }
    if(end==null){
        end=".";
    }
    if(vari.length>length){
        return vari.substring(0,length-end.length)+end;
    }
}
   
console.log(text_truncate("hello world",6,".."));




//p15 this code will return the normal number to humanlize number

function humanize_format(vari){
    if (vari%100>=11 & vari%100<=13){
        return vari+"th";
    }
        switch(vari%10){
            case 1:return vari+"st";
            case 2: return vari+"nd";
            case 3: return vari+"rd";
        }
        return vari+"th";
}
console.log(humanize_format("121"));

//p14 this code will repeat the variable according to their repeation

function re(vari,val){
    return vari.repeat(val);
}
console.log(re("hi",100));


//p13 this code is used to un cammelised the string and then place the user requried strin at that palce

function uncommelize(vari,val=" "){
    return vari.replace(/([A-Z])/g, val + "$1").toLowerCase(); 
    //  in the abouve line the $1 is that if we find the capital letter in the string then it will replace the val at that position 
}
console.log(uncommelize("helloWorld"));
console.log(uncommelize("helloWorldAll","-"));

//p12 this code convert the variable to the camel case

function upercase(vari) {
    var val = vari.split(" ");
    for (let i = 0; i < val.length; i++) {
        val[i] = val[i].charAt(0).toUpperCase() + val[i].slice(1);
    }
    return val.join("");
}
console.log(upercase("hello world"));
console.log(upercase("helloworld1"));



//p11 this code swap the upper case variable to lower and lower to upper

function swapchar(vari){
    var val=vari.split("");
    for(let i=0;i<val.length;i++){
        if (val[i] === val[i].toUpperCase()) {
            val[i] = val[i].toLowerCase();
        }
        else
        {
            val[i]=val[i].toLowerCase();
        }
    }
    return val.join("");
}
console.log(swapchar("aA"));

//p10 this code will change the first letter of the variable to upper case

function upercase(vari) {
    var val = vari.split(" ");
    for (let i = 0; i < val.length; i++) {
        val[i] = val[i].charAt(0).toUpperCase() + val[i].slice(1);
    }
    return val.join(" ");
}
console.log(upercase("hello world"));



//p9 on this code we just convert the variable to upper case and then return the same

function upercase(vari){
    return vari.charAt(0).toUpperCase()+vari.slice(1);
}
console.log(upercase("hello world"));




//p8 the code willconvert all the upper case letter to lower and the replace the space with "-"

function para(vari){
    return vari.toLowerCase().replace(/ /g,"-");
}
console.log(para("Hello world"));




// P7 the function will hide the half of the user email for security

function emailhide(vari){
    var val1=vari.split("@");
    var avg = Math.floor(val1[0].length / 2);
    val2=val1[0].substring(0,avg);
    return val2+"...@"+val1[1];
}
console.log(emailhide("superman@gmail.com"));




// P6 this code convert the number into the abriviative form

function abbriv(vari){
    const val=vari.split(" ");
    return val[0]+" "+val[1].charAt(0)+".";
}
console.log(abbriv("hello world"));




// P5 the code cut the string into user required range

function cut(vari,val){
    return vari.slice(0,val);
}
console.log(cut("robin singh",4));




// P4 this function reture the split the string in to two part 

function convertstr(vari){
    return vari.split(" ");
}
console.log(convertstr("hello world"));

// // P4.1 this under piece of code return the string to character array

function convertstr(vari){
    return vari.split("");
}
console.log(convertstr("hello world"));





// P3 the program to find the strinh is empty or not

function isempty(vari){
    if(!vari.search(" ")){
        return true;
    }
    else{
        return false;
    }
}
console.log(isempty(" "));
console.log(isempty("abc"));




// P2 the function in which we find the given number is string or not

const variable="hello world";
function isstring(vari){
    if(typeof vari==="string"){
        return true;
        // console.log("it is string");
    }
    else{
        return false;
        // console.log("it is not string");
    } 
}
console.log(isstring(variable));


//p-1 the code to finde that string is palindrome or not

function reversestr(str){
    return str.split('').reverse().join('');
}
const vari=reversestr("madam");
const variab="madam";
console.log(vari);
console.log(variab);
if(vari==variab){
    console.log("it is palindrome");
}
else{
    console.log("it is not palindrome");   
}