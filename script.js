

let digit;

digit = 0;

if(digit > 0){
    console.log("The number is positive");

}

else if(digit < 0){
    console.log("The number is negetive");
}

else{
    console.log("The number is 0");
}


let number;

number = 67;

if(number%2 == 0){
    console.log("This is even number");
}

else{
    console.log("This is odd numner");
}

let mark;

mark = -65;

if(mark < 0 || mark > 100){

    console.log("Invalid Mark");
}

else if(mark >= 80){ //80 81 82 83 84 85 86 87 88 89 90....100

    console.log("The grade is A+");
}

else if(mark >= 70){ //70 71 72 73 74 75 76...79 

    console.log("The grade is A");
}

else if(mark >= 60){ //60 61 62 63 64 65 66 67...69

    console.log("The grade is A-");
}

else if(mark >= 50){ //50 51 52 53 54 55 56...59

    console.log("The grade is B");
}

else if(mark >= 40){ //40 41 42 43 44 45 46...49

    console.log("The grade is C");
}

else if(mark >=30){

    console.log("The grade is D")
}

else{

    console.log("The grade is F")
}