// ==========================================
// A2Z STUDENT RESULT PORTAL V2
// RESULT SYSTEM UPDATED
// ==========================================


// LOGIN DATA

let student = JSON.parse(
    localStorage.getItem("studentData")
);


if(!student){
    window.location.href="index.html";
}



// GOOGLE SHEET LINKS
const sem1URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";
    
const sem1URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTo6Y5uupGDZ9jWYody4pmgMku_cHasO7sDyIh2PDnLLBpUmlm7-UxGbxO2pI0PHyIux_m8PvtCZJQE/pub?output=csv";


const sem2URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT8PbCN18-Hw-ja1f7RDbvU9SQQ9c7cdAHzEIMBErrMGOHaAF6pSaO6OnGyUUHeNrfuX0scoKr9_et6/pub?output=csv";




// PAGE LOAD

window.onload = function(){

    loadStudentDetails();

    detectCourse();

};




// STUDENT DETAILS

function loadStudentDetails(){

document.getElementById("studentName").innerText =
student.name;


document.getElementById("admissionNo").innerText =
student.admissionNo;


document.getElementById("course").innerText =
student.course;


document.getElementById("examDate").innerText =
student.examDate;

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



document.getElementById("semesterSelect")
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





// =================================
// SEMESTER RESULT
// =================================

function loadSemester(sem){


let url =
sem==="SEM 1" ? sem1URL : sem2URL;



fetch(url)

.then(res=>res.text())

.then(data=>{


let rows =
data.split("\n").slice(1);



let table =
document.getElementById("resultTableBody");


table.innerHTML="";


let total=0;

let count=0;



rows.forEach(row=>{


if(!row.trim()) return;



let col =
row.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);



if(!col) return;



let adm =
(col[2] || "")
.replace(/"/g,"")
.trim()
.toUpperCase();



if(
adm === student.admissionNo.toUpperCase()
){



for(let i=6;i<col.length;i++){


let mark =
Number(
(col[i]||"")
.replace(/"/g,"")
.trim()
);



if(!isNaN(mark)){


total += mark;

count++;



table.innerHTML +=`

<tr>

<td>
${getSubjectName(i,sem)}
</td>

<td>
${mark}
</td>

<td>
${getGrade(mark)}
</td>

</tr>

`;


}


}



}



});



calculateResult(total,count);



});


}






// SUBJECT NAME

function getSubjectName(index,sem){


let subjects;



if(sem==="SEM 1"){


subjects=[

"COMMUNICATIVE ENGLISH AND COMPUTER FUNDAMENTALS",

"BASIC SCIENCE AND MATHEMATICS",

"HYDRAULICS AND ENGINE TECHNOLOGY",

"FORKLIFT OPERATIONS AND MAINTENANCE",

"ENGINEERING DRAWING"

];


}

else{


subjects=[

"TRANSMISSION SYSTEM",

"AUTOMOBILE ENGINEERING",

"QUALITY CONTROL AND INDUSTRIAL MANAGEMENT",

"EXCAVATORS AND CRANE OPERATION AND MANAGEMENT"

];


}



return subjects[index-6] || "SUBJECT";


}






// =================================
// OTHER COURSE RESULT
// =================================

function loadOtherCourse(){


let table =
document.getElementById("resultTableBody");


table.innerHTML="";


fetch(sem1URL)

.then(res=>res.text())

.then(data=>{


let rows =
data.split("\n").slice(1);


let overall="PASS";

let found=0;



rows.forEach(row=>{


if(!row.trim()) return;



let col =
row.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);



if(!col || col.length<7) return;



let adm =
(col[2]||"")
.replace(/"/g,"")
.trim()
.toUpperCase();



if(
adm === student.admissionNo.toUpperCase()
){


let subject =
(col[col.length-3] || "")
.replace(/"/g,"")
.trim();


let result =
(col[col.length-2] || "")
.replace(/"/g,"")
.trim()
.toUpperCase();


if(subject){


table.innerHTML +=`

<tr>

<td>${subject}</td>

<td>${result}</td>

</tr>

`;

found++;

}



if(result==="FAIL")
overall="FAIL";


}



});



document.getElementById("finalGrade")
.innerText=overall;


if(found===0){

table.innerHTML=

`
<tr>
<td colspan="2">
NO RESULT FOUND
</td>
</tr>
`;

}



});

}// =================================
// GRADE FUNCTION
// =================================

function getGrade(mark){


if(mark >= 90)
return "A+";


else if(mark >= 80)
return "A";


else if(mark >= 70)
return "B";


else if(mark >= 60)
return "C";


else if(mark >= 50)
return "D";


else
return "FAIL";


}





// =================================
// CALCULATE RESULT
// =================================

function calculateResult(total,count){


let percentage = 0;


if(count>0){

percentage =
(total/(count*100))*100;

}



let grade;



if(percentage>=90)
grade="A+";


else if(percentage>=80)
grade="A";


else if(percentage>=70)
grade="B";


else if(percentage>=60)
grade="C";


else if(percentage>=50)
grade="D";


else
grade="FAIL";





document.getElementById("totalMark")
.innerText =
total;



document.getElementById("percentage")
.innerText =
percentage.toFixed(2)+"%";



document.getElementById("finalGrade")
.innerText =
grade;




showFinalResult(
grade==="FAIL" ? "FAIL":"PASS",
grade
);



}






// =================================
// FINAL RESULT DISPLAY
// =================================

function showFinalResult(status,grade){



let result =
document.getElementById("finalResult");



if(result){


result.innerText =
"OVERALL RESULT : "+status;


}



}






// =================================
// PDF DOWNLOAD
// =================================

function downloadPDF(){


const {jsPDF} =
window.jspdf;



let pdf =
new jsPDF(
"p",
"mm",
"a4"
);



let width =
pdf.internal.pageSize.getWidth();

let logo = document.getElementById("a2zLogo");


if(logo){

let canvas = document.createElement("canvas");

let ctx = canvas.getContext("2d");


canvas.width = logo.naturalWidth;

canvas.height = logo.naturalHeight;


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
25,
25
);

}


// HEADER

pdf.setFillColor(
160,
0,
0
);


pdf.rect(
0,
0,
width,
38,
"F"
);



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




// STUDENT DETAILS


pdf.setFontSize(12);


pdf.text(
"Student Information",
15,
52
);



pdf.text(
"Name : "+student.name,
15,
65
);


pdf.text(
"Admission No : "+student.admissionNo,
15,
73
);


pdf.text(
"Course : "+student.course,
15,
81
);


pdf.text(
"Exam Date : "+student.examDate,
15,
89
);






// TABLE DATA


let data=[];



document
.querySelectorAll("#resultTableBody tr")
.forEach(row=>{


let td =
row.querySelectorAll("td");



if(td.length>=2){


data.push([

td[0].innerText,

td[1].innerText

]);


}



});






// TABLE



pdf.autoTable({


startY:105,


head:[

[

"SUBJECT",

student.course.toUpperCase().includes("PDAME")
?
"MARK"
:
"RESULT"

]

],


body:data,


theme:"grid",


styles:{

fontSize:10

}



});






// SUMMARY



let y =
pdf.lastAutoTable.finalY + 15;



if(
student.course.toUpperCase()
.includes("PDAME")
||
student.course.toUpperCase()
.includes("PDDME")
){


pdf.text(
"Total Mark : "+
document.getElementById("totalMark").innerText,
15,
y
);



pdf.text(
"Percentage : "+
document.getElementById("percentage").innerText,
15,
y+8
);



}



pdf.text(
document.getElementById("finalResult").innerText,
15,
y+20
);






// SAVE


pdf.save(
student.name+"_Result_Card.pdf"
);



}
