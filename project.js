let fullname = prompt("enter your name:","guest");
if(fullname==null) {
    console.log("quit");
} else if(fullname.trim() === "") {
    console.log("no name entered");
} else {
    console.log("welcome!");
}


