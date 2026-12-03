// ======================================
// A2Z STUDENT RESULT PORTAL V2
// RESULT SYSTEM
// ======================================



let student =
JSON.parse(
localStorage.getItem("studentData")
);



// CHECK LOGIN

if(!student){

    window.location.href="index.html";

}





// GOOGLE SHEET LINKS

const pdameSheetURL =
"https://docs.google.com/spreadsheets/d/YOUR_PDAME_SHEET_ID/pub?output=csv";


const otherCourseSheetURL =
"https://docs.google.com/spreadsheets/d/YOUR_OTHER_SHEET_ID/pub?output=csv";






// PAGE LOAD

window.onload=function(){


loadStudentDetails();


loadResult();



};







// LOAD STUDENT DETAILS

function loadStudentDetails(){


document.getElementById("studentName")
.innerText =
student.name;


document.getElementById("admissionNo")
.innerText =
student.admissionNo;


document.getElementById("course")
.innerText =
student.course;


document.getElementById("examDate")
.innerText =
student.examDate;



}







// LOAD RESULT

function loadResult(){



let course =
student.course
.toUpperCase();



if(course.includes("PDAME")
||
course.includes("PDDME")){


loadPDAMEResult();


}

else{


loadOtherCourseResult();


}



}







// ================================
// PDAME RESULT
// ================================


function loadPDAMEResult(){



fetch(pdameSheetURL)



.then(res=>res.text())



.then(data=>{


let rows =
data.split("\n")
.slice(1);



let table =
document.getElementById(
"resultTableBody"
);



table.innerHTML="";



let total=0;

let count=0;



rows.forEach(row=>{


let col =
row.split(",");



let adm =
col[0]
.trim()
.toUpperCase();



if(adm === student.admissionNo){



let mark =
Number(col[3]);



total += mark;

count++;




let grade =
calculateGrade(mark);



table.innerHTML += `

<tr>

<td>${col[2]}</td>

<td>${mark}</td>

<td>
<span class="grade grade-a">
${grade}
</span>
</td>

</tr>

`;



}




});



showSummary(
total,
count
);



});



}









// ================================
// OTHER COURSE RESULT
// ================================


function loadOtherCourseResult(){



document.getElementById(
"semesterBox"
).style.display="none";



fetch(otherCourseSheetURL)



.then(res=>res.text())



.then(data=>{



let rows =
data.split("\n")
.slice(1);



let table =
document.getElementById(
"resultTableBody"
);



table.innerHTML="";



let pass=true;

let count=0;



rows.forEach(row=>{


let col =
row.split(",");



if(
col[0]
.trim()
.toUpperCase()
===
student.admissionNo
){


count++;



if(
col[2]
.trim()
.toUpperCase()
!=="PASS"
){

pass=false;

}




table.innerHTML +=`

<tr>

<td>${col[1]}</td>

<td>-</td>

<td>

${col[2]}

</td>

</tr>

`;



}



});




if(count>0){


if(pass){


showFinalResult(
"PASS",
"pass"
);


}

else{


showFinalResult(
"FAIL",
"fail"
);


}



}



});



}









// ================================
// SUMMARY
// ================================


function showSummary(total,count){



let percentage =
(
total /
(count*100)
*100
)
.toFixed(2);



document.getElementById(
"totalMark"
)
.innerText =
total;



document.getElementById(
"percentage"
)
.innerText =
percentage+"%";



document.getElementById(
"finalGrade"
)
.innerText =
calculateGrade(
percentage
);



if(percentage>=40){


showFinalResult(
"PASS",
"pass"
);


}

else{


showFinalResult(
"FAIL",
"fail"
);


}



}








// FINAL RESULT


function showFinalResult(text,type){



let box =
document.getElementById(
"finalResult"
);



box.innerText =
"OVERALL RESULT : "+text;


box.className =
"final-result "+type;



}








// GRADE


function calculateGrade(mark){



if(mark>=90)
return "A+";


if(mark>=80)
return "A";


if(mark>=70)
return "B";


if(mark>=60)
return "C";


return "D";


}








// ================================
// PDF DOWNLOAD
// ================================


function downloadPDF(){



const {jsPDF}=window.jspdf;


let pdf =
new jsPDF();



pdf.setFontSize(18);


pdf.text(
"A2Z TECHNICAL INSTITUTE",
105,
25,
{
align:"center"
}
);



pdf.setFontSize(12);



pdf.text(
"Student Result Card",
105,
40,
{
align:"center"
}
);



pdf.text(
"Name : "+student.name,
20,
65
);



pdf.text(
"Admission No : "+student.admissionNo,
20,
75
);



pdf.text(
"Course : "+student.course,
20,
85
);



pdf.text(
document.getElementById(
"finalResult"
).innerText,
20,
110
);



pdf.save(
student.name+"_Result.pdf"
);



}
