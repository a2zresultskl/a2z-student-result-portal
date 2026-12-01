// =====================================
// A2Z Student Result Portal
// Search Controller
// =====================================



function searchResult(){


let admissionNo = document
.getElementById("admissionNo")
.value
.trim();




if(admissionNo === ""){


document.getElementById("message").innerHTML =
"Please Enter Admission Number";


return;


}




// Save Admission Number

localStorage.setItem(
"admissionNo",
admissionNo
);




// Open Result Page

window.location.href = "result.html";



}







// Grade Calculation

function calculateGrade(mark){


if(mark >= 90){

return "A+";

}

else if(mark >= 80){

return "A";

}

else if(mark >= 70){

return "B+";

}

else if(mark >= 60){

return "B";

}

else if(mark >= 50){

return "C";

}

else{

return "F";

}


}
