let marks = 95;
 marks += 5;

let grade;
if(marks >= 90 && marks<=100){
    console.log("grade A");
}
else if(marks >= 70 && marks <= 89){
    console.log("grade B");
}
else if(marks >= 50 && marks <= 69){
    console.log("grade C");
}
else{
    console.log("grade F")
}
 

let result = marks<=50 ? "pass" : "Fail";

let remarks;

switch(grade){
    case "Grade A":
        remarks:"Excellent";
        break;
    case "Grade B":
        remarks:"Good";
        break;
    case "Grade C":
        remarks:"Poor";
        break;
    case "Grade D":
        remarks:"Worst";
        break;
        
}
console.log(marks);
console.log(grade);
console.log(result);
console.log(remarks);