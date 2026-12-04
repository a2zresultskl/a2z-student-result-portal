// ==========================================
// A2Z STUDENT RESULT PORTAL V2
// FINAL RESULT SYSTEM
// ==========================================


// GET LOGIN DATA

let student = JSON.parse(
    localStorage.getItem("studentData")
);



if(!student){

    window.location.href="index.html";

}




// GOOGLE SHEET LINKS


const otherCourseURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";


const sem1URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTo6Y5uupGDZ9jWYody4pmgMku_cHasO7sDyIh2PDnLLBpUmlm7-UxGbxO2pI0PHyIux_m8PvtCZJQE/pub?output=csv";


const sem2URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT8PbCN18-Hw-ja1f7RDbvU9SQQ9c7cdAHzEIMBErrMGOHaAF6pSaO6OnGyUUHeNrfuX0scoKr9_et6/pub?output=csv";




// LOAD PAGE


window.onload=function(){

    loadStudentDetails();

    detectCourse();

};





// STUDENT DETAILS


function loadStudentDetails(){


document.getElementById("studentName")
.innerText = student.name;


document.getElementById("admissionNo")
.innerText = student.admissionNo;


document.getElementById("course")
.innerText = student.course;


document.getElementById("examDate")
.innerText = student.examDate;



}






// COURSE DETECTION


function detectCourse(){


let course =
student.course.toUpperCase();



if(
course.includes("PDAME") ||
course.includes("PDDME")
){


document.getElementById("semesterBox")
.style.display="flex";


loadSemester("SEM 1");



document
.getElementById("semesterSelect")
.addEventListener(
"change",
function(){

loadSemester(this.value);

});



}

else{


document.getElementById("semesterBox")
.style.display="none";


loadOtherCourse();


}



}






// ===============================
// SEMESTER RESULT
// ===============================


function loadSemester(sem){



let url;



if(sem==="SEM 1"){

url=sem1URL;

}
else{

url=sem2URL;

}



fetch(url)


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

let subjects=0;



rows.forEach(row=>{



let col =
row.split(",");



let adm =
col[2]
.trim()
.toUpperCase();



if(adm === student.admissionNo.toUpperCase()){



for(
let i=6;
i<col.length;
i++
){


let mark =
Number(col[i]);



if(!isNaN(mark)){



total += mark;

subjects++;



table.innerHTML +=`

<tr>

<td>
${getSubjectName(i)}
</td>


<td>
${mark}
</td>


<td>
${gradeMark(mark)}
</td>


</tr>


`;



}



}



}



});




calculateResult(
total,
subjects
);



});



}







// SUBJECT NAME

function getSubjectName(index){


let sem = 
document.getElementById("semesterSelect").value;


let subjects = [];



if(sem === "SEM 1"){


subjects = [

"COMMUNICATIVE ENGLISH AND COMPUTER FUNDAMENTALS",

"BASIC SCIENCE AND MATHEMATICS",

"HYDRAULICS AND ENGINE TECHNOLOGY",

"FORKLIFT OPERATIONS AND MAINTENANCE",

"ENGINEERING DRAWING"

];


}

else{


subjects = [

"TRANSMISSION SYSTEM",

"AUTOMOBILE ENGINEERING",

"QUALITY CONTROL AND INDUSTRIAL MANAGEMENT",

"EXCAVATORS AND CRANE OPERATION AND MANAGEMENT"

];


}



return subjects[index-6] || "Subject";


}






// =================================
// OTHER COURSE RESULT
// =================================

function loadOtherCourse(){


let table =
document.getElementById("resultTableBody");


table.innerHTML="";



fetch(otherCourseURL)

.then(res=>res.text())

.then(data=>{


let rows =
data.split("\n").slice(1);


let overall="PASS";

let count=0;



rows.forEach(row=>{


if(!row.trim()) return;



let col =
row.split(",");



let admission =
(col[2] || "")
.replace(/"/g,"")
.trim()
.toUpperCase();



if(
admission === student.admissionNo
.trim()
.toUpperCase()
){



let subject =
(col[5] || "")
.replace(/"/g,"")
.trim();



let result =
(col[6] || "")
.replace(/"/g,"")
.trim()
.toUpperCase();



if(subject){


table.innerHTML +=`

<tr>

<td>
${subject}
</td>

<td>
${result}
</td>

</tr>

`;

count++;

}



if(result==="FAIL"){

overall="FAIL";

}


}



});





document.getElementById("finalGrade")
.innerText = overall;



document.getElementById("finalResult")
.innerText =
"OVERALL RESULT : "+overall;



if(count===0){


table.innerHTML=`

<tr>

<td colspan="2">
NO SUBJECT RESULT FOUND
</td>

</tr>

`;

}



})

.catch(err=>{

console.log(
"OTHER COURSE ERROR:",
err
);

});


}


// ==========================================
// PROFESSIONAL PDF DOWNLOAD
// ==========================================

function downloadPDF(){


const { jsPDF } = window.jspdf;


let pdf = new jsPDF(
"p",
"mm",
"a4"
);



let pageWidth =
pdf.internal.pageSize.getWidth();




// ==========================
// HEADER
// ==========================


pdf.setFillColor(
160,
0,
0
);


pdf.rect(
0,
0,
pageWidth,
38,
"F"
);




// LOGO

let logo =
document.getElementById("a2zLogo");



if(logo){


let canvas =
document.createElement("canvas");


let ctx =
canvas.getContext("2d");


canvas.width =
logo.naturalWidth;


canvas.height =
logo.naturalHeight;



ctx.drawImage(
logo,
0,
0
);



let logoData =
canvas.toDataURL("image/png");



pdf.addImage(
logoData,
"PNG",
15,
7,
24,
24
);


}




// HEADER TEXT


pdf.setTextColor(
255,
255,
255
);


pdf.setFontSize(18);


pdf.text(
"A2Z TECHNICAL INSTITUTE",
50,
16
);



pdf.setFontSize(11);


pdf.text(
"STUDENT RESULT CARD",
50,
25
);





pdf.setTextColor(
0,
0,
0
);






// ==========================
// STUDENT DETAILS
// ==========================


pdf.setFontSize(13);


pdf.text(
"Student Information",
15,
52
);



pdf.rect(
15,
58,
180,
35
);


pdf.setFontSize(10);



pdf.text(
"Name : "+student.name,
22,
70
);



pdf.text(
"Admission No : "+student.admissionNo,
22,
78
);



pdf.text(
"Course : "+student.course,
110,
70
);



pdf.text(
"Batch : "+student.examDate,
110,
78
);






// ==========================
// TABLE DATA
// ==========================

let tableData = [];

let isOtherCourse =
!(
student.course.toUpperCase().includes("PDAME") ||
student.course.toUpperCase().includes("PDDME")
);



document
.querySelectorAll("#resultTableBody tr")
.forEach(row=>{


let td = row.querySelectorAll("td");



if(isOtherCourse && td.length==2){


tableData.push([

td[0].innerText,

td[1].innerText

]);


}


else if(!isOtherCourse && td.length==3){


tableData.push([

td[0].innerText,

td[1].innerText,

td[2].innerText

]);


}


});



pdf.autoTable({

startY:105,


head:[

isOtherCourse ?

[
"SUBJECT",
"RESULT"
]

:

[
"SUBJECT",
"MARK",
"GRADE"
]

],


body:tableData,


theme:"grid",


styles:{

fontSize:10

}

});




// ==========================
// SUMMARY
// ==========================


let finalY =
pdf.lastAutoTable.finalY + 15;



pdf.rect(
15,
finalY,
180,
35
);


pdf.text(
"Total Mark : "+
document.getElementById("totalMark").innerText,
25,
finalY+12
);



pdf.text(
"Percentage : "+
document.getElementById("percentage").innerText,
25,
finalY+22
);





pdf.text(
document.getElementById("finalResult").innerText,
120,
finalY+17
);






// FOOTER


pdf.setFontSize(9);


pdf.text(
"A2Z Technical Institute",
105,
285,
{
align:"center"
}
);






// SAVE


pdf.save(
student.name+"_Result_Card.pdf"
);



}

// =================================
// GRADE FUNCTION
// =================================

function gradeMark(mark){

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
        return "C+";
    }
    else if(mark >= 40){
        return "C";
    }
    else if(mark >= 30){
        return "D+";
    }
    else{
        return "FAIL";
    }

}


// =================================
// CALCULATE RESULT
// =================================

 // calculateResult(total,count);

let percentage = 0;


if(count > 0){

percentage = 
(total / (count * 100)) * 100;

}



let grade;


if(percentage >= 90){

grade = "A+";

}
else if(percentage >= 80){

grade = "A";

}
else if(percentage >= 70){

grade = "B+";

}
else if(percentage >= 60){

grade = "B";

}
else if(percentage >= 50){

grade = "C+";

}
else if(percentage >= 40){

grade = "C";

}
else if(percentage >= 30){

grade = "D+";

}    
else{

grade = "FAIL";

}





let totalBox =
document.getElementById("totalMark");


if(totalBox){

totalBox.innerText = total;

}



let percentageBox =
document.getElementById("percentage");


if(percentageBox){

percentageBox.innerText =
percentage.toFixed(2)+"%";

}



let gradeBox =
document.getElementById("finalGrade");


if(gradeBox){

gradeBox.innerText = grade;

}



let resultBox =
document.getElementById("finalResult");


if(resultBox){

resultBox.innerText =
"OVERALL RESULT : " +
(grade==="FAIL" ? "FAIL" : "PASS");

}



}
