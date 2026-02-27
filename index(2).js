// Arithmetic operators
let num = 23;
if(num %2 == 0) {
    console.log("Good");
} else {
    console.log('bad');
}


let number='2';
switch(number) {
    case '1':
        console.log("january" + "," + "february" + "," + "march");
        break;
    case '2':
        console.log("april" + "," + "may" + "," + "june");
        break;
    case '3':
        console.log("july" + "," + "august" + "," + "september");
        break
    case '4':
        console.log("october" + "," + "november" + "," + "december");
        break;
    default:
        console.log("return");
    
    
}

let word = "Apple";
if((word[0]=='A' || word[0]=='a') && word.length>=5) {
    console.log("golden string")
} else {
    console.log("bad");
}

let a = 23;
let b = 34;
let c=19;
if(a>b && a>c) {
    console.log(a);
} else {
    if(b>c) {
        console.log(b);
    } else {
        console.log(c);
    }
}

let m=234;
let n=344;

if( m%10 == n%10) {
    console.log("same lastdigit");
} else {
    console.log("not same lastdigit");
}
let msg = "    hello!  ";
console.log(msg.trim().toUpperCase());

let nam = "ApnaCollege";
console.log(nam.slice(4,9))
console.log(nam.indexOf("na"));
console.log(nam.replace("Apna","our"));
let students = ['aman','shradha','neha','arti','puja'];
console.log(students[2].replace('neha','nikhil'));
let nums1 = ['2','4','6','8'];
let info = ["shradha",'12','23.7'];
let newArr = [];
let name = "rohit";


console.log("hi, there!");
setTimeout( () => {
    console.log("apna college");
},4000);

console.log("welcome to");
console.log("always keep your mind in your goal's direction");
