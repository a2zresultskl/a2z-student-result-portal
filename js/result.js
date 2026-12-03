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


let pdf = new jsPDF("p","mm","a4");



let y = 20;


// HEADER

pdf.setFontSize(18);

pdf.text(
"A2Z TECHNICAL INSTITUTE",
105,
y,
{
align:"center"
}
);


y += 8;


pdf.setFontSize(13);

pdf.text(
"STUDENT RESULT CARD",
105,
y,
{
align:"center"
}
);


y += 15;



// STUDENT DETAILS


pdf.setFontSize(11);


pdf.text(
"Student Name : "+student.name,
20,
y
);


y += 8;


pdf.text(
"Admission No : "+student.admissionNo,
20,
y
);


y += 8;


pdf.text(
"Course : "+student.course,
20,
y
);


y += 8;


pdf.text(
"Batch / Exam Date : "+student.examDate,
20,
y
);



y += 15;



// TABLE HEADER


pdf.setFontSize(11);


pdf.text(
"Subject",
20,
y
);


pdf.text(
"Mark",
120,
y
);


pdf.text(
"Grade",
160,
y
);



y += 8;



// GET TABLE DATA


let rows =
document.querySelectorAll(
"#resultTableBody tr"
);



rows.forEach(row=>{


let data =
row.querySelectorAll("td");



if(data.length>0){


pdf.text(
data[0].innerText.substring(0,35),
20,
y
);



pdf.text(
data[1].innerText,
120,
y
);



pdf.text(
data[2].innerText,
160,
y
);



y += 7;



}



});





y += 10;


// SUMMARY


pdf.text(
"Total Mark : "+
document.getElementById("totalMark").innerText,
20,
y
);



y += 8;



pdf.text(
"Percentage : "+
document.getElementById("percentage").innerText,
20,
y
);



y += 8;



pdf.text(
document.getElementById("finalResult").innerText,
20,
y
);



y += 20;



pdf.text(
"Authorized Signature",
150,
y
);



pdf.save(
student.name+"_Result_Card.pdf"
);



}
