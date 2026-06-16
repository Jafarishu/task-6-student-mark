let marks = 89;
let bonus = 5;

 marks += bonus;

let grade;


if(marks>=90){
    grade = "Grade A";
}
else if(marks>=70){
    grade = "Grade B";
}
else if(marks>=50){
    grade = "Grade c";
}
else{
    grade = "Grade F";
}

let result = marks >= 50 ? "pass" : "fail";

let remarks;

switch(remarks){
    case "A":
        remarks = "Excellent";
        break;

        case "B":
        remarks = "Good";
        break;

        case "C":
        remarks = "Below Average";
        break;

        case "F":
        remarks = "Very Low";
        break;
}

console.log(marks);
console.log(grade);
console.log(result);
console.log(remarks);