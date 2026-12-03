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
${getGrade(mark)}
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


let subjects = [

"Communicative English and Computer Fundamentals",

"Basic Science and Mathematics",

"Hydraulics and Engine Technology",

"Forklift Operations and Maintenance",

"Engineering Drawing",

"Transmission System",

"Automobile Engineering",

"Quality Control and Industrial Management",

"Excavators and Crane Operation and Management"

];


return subjects[index-6] || "Subject";



}







// OTHER COURSE


function loadOtherCourse(){



let table =
document.getElementById(
"resultTableBody"
);



table.innerHTML="";



let result =
student.result.toUpperCase();



table.innerHTML +=`

<tr>

<td>
${student.subject}
</td>

<td>
-
</td>

<td>
${result}
</td>


</tr>

`;



if(result==="PASS"){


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








// CALCULATE RESULT


function calculateResult(total,count){



let percentage =
(
total/(count*100)*100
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
getGrade(percentage);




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







// GRADE


function getGrade(mark){


mark=Number(mark);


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







// ==========================================
// PROFESSIONAL PDF DOWNLOAD
// ==========================================

function downloadPDF(){


const { jsPDF } = window.jspdf;

const pdf = new jsPDF("p", "mm", "a4");

const pageWidth = pdf.internal.pageSize.getWidth();

const logo = document.getElementById("a2zLogo");



// =====================
// HEADER
// =====================

pdf.setFillColor(140,0,0);
pdf.rect(0,0,pageWidth,35,"F");



if(logo){

let canvas = document.createElement("canvas");

let ctx = canvas.getContext("2d");


canvas.width = logo.width;

canvas.height = logo.height;


ctx.drawImage(
logo,
0,
0
);


const logo = document.getElementById("a2zLogo");

...

if(logo){

pdf.addImage(
logo,
"PNG",
12,
5,
22,
22
);

}

pdf.setTextColor(255,255,255);

pdf.setFont("helvetica","bold");

pdf.setFontSize(18);

pdf.text(
"A2Z TECHNICAL INSTITUTE",
40,
15
);

pdf.setFontSize(11);

pdf.text(
"Student Result Card",
40,
23
);

pdf.text(
"www.a2zinstitute.in",
40,
29
);



pdf.setTextColor(0,0,0);




// =====================
// STUDENT DETAILS CARD
// =====================

pdf.roundRect(
12,
42,
186,
38,
2,
2
);



pdf.setFontSize(13);

pdf.setFont("helvetica","bold");

pdf.text(
"Student Information",
18,
50
);



pdf.setFont("helvetica","normal");

pdf.setFontSize(10);



pdf.text(
"Student Name : " + student.name,
18,
60
);



pdf.text(
"Admission No : " + student.admissionNo,
18,
68
);



pdf.text(
"Course : " + student.course,
110,
60
);



pdf.text(
"Batch : " + student.examDate,
110,
68
);



let y = 95;
    
// ======================
// ACADEMIC PERFORMANCE
// ======================

pdf.setFontSize(13);
pdf.setFont("helvetica","bold");

pdf.text(
"Academic Performance",
15,
y
);

y += 8;



let tableData = [];



document
.querySelectorAll("#resultTableBody tr")
.forEach(row=>{

let td =
row.querySelectorAll("td");



if(td.length==3){

tableData.push([

td[0].innerText,

td[1].innerText,

td[2].innerText

]);

}

});





pdf.autoTable({

startY:y,

head:[

["Subject","Mark","Grade"]

],

body:tableData,

theme:"grid",

styles:{

fontSize:10,

cellPadding:3,

halign:"center",

valign:"middle"

},

headStyles:{

fillColor:[140,0,0],

textColor:255,

fontStyle:"bold"

},

columnStyles:{

0:{halign:"left",cellWidth:110},

1:{cellWidth:30},

2:{cellWidth:30}

}

});



y = pdf.lastAutoTable.finalY + 10;

// ==============================
// RESULT SUMMARY BOX
// ==============================


pdf.setFontSize(13);

pdf.setFont(
"helvetica",
"bold"
);


pdf.text(
"Result Summary",
15,
y
);


y += 8;



// SUMMARY BOX

pdf.roundRect(
15,
y,
180,
35,
3,
3
);



pdf.setFontSize(11);

pdf.setFont(
"helvetica",
"normal"
);



pdf.text(
"Total Mark : " +
document.getElementById("totalMark").innerText,
25,
y+12
);



pdf.text(
"Percentage : " +
document.getElementById("percentage").innerText,
25,
y+22
);





// RESULT STATUS


let resultText =
document.getElementById("finalResult")
.innerText;



if(resultText.includes("PASS")){


pdf.setFillColor(
0,
150,
0
);


}
else{


pdf.setFillColor(
200,
0,
0
);


}



pdf.roundRect(
120,
y+8,
55,
15,
3,
3,
"F"
);



pdf.setTextColor(
255,
255,
255
);



pdf.setFont(
"helvetica",
"bold"
);



pdf.text(
resultText,
147,
y+18,
{
align:"center"
}
);



pdf.setTextColor(
0,
0,
0
);





// ==============================
// SIGNATURE SECTION
// ==============================


y += 65;



pdf.setFontSize(10);


pdf.line(
130,
y,
180,
y
);



pdf.text(
"Authorized Signature",
132,
y+8
);



pdf.text(
"Academic Department",
132,
y+15
);





// ==============================
// FOOTER
// ==============================


pdf.setFontSize(9);



pdf.text(
"A2Z Technical Institute | Official Student Result Portal",
105,
285,
{
align:"center"
}
);



// SAVE PDF

pdf.save(
student.name+"_Result_Card.pdf"
);


}


console.log("RESULT JS LOADED");
