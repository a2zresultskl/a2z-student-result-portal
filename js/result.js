// ======================================================
// A2Z STUDENT RESULT PORTAL
// FINAL RESULT SYSTEM
// PART 1 : STUDENT DATA LOADING & COURSE DETECTION
// ======================================================


// ================= GOOGLE SHEET LINKS =================


// Student Details Sheet

const STUDENT_DETAILS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";


// PDAME / PDDME Marks Sheet

const SEMESTER_RESULTS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTo6Y5uupGDZ9jWYody4pmgMku_cHasO7sDyIh2PDnLLBpUmlm7-UxGbxO2pI0PHyIux_m8PvtCZJQE/pub?output=csv";


// Other Course Result Sheet

const SHORT_COURSE_RESULTS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT8PbCN18-Hw-ja1f7RDbvU9SQQ9c7cdAHzEIMBErrMGOHaAF6pSaO6OnGyUUHeNrfuX0scoKr9_et6/pub?output=csv";




// ================= VARIABLES =================


let student = {};

let admissionNumber = "";

let isPDAME = false;





// ================= PAGE LOAD =================


window.onload = function(){


    admissionNumber =
    localStorage.getItem("studentAdmissionNo");



    if(!admissionNumber){


        window.location.href="index.html";

        return;

    }



    loadStudentDetails();


};






// ================= LOAD STUDENT DETAILS =================


async function loadStudentDetails(){


try{


let response =
await fetch(STUDENT_DETAILS_URL);



let csv =
await response.text();



let rows =
convertCSV(csv);





for(let i=1;i<rows.length;i++){



let data = rows[i];



// SHEET FORMAT:
//
// SL NO
// NAME
// ADMISSION NO
// COURSE
// EXAM DATE
// SUBJECT
// RESULT
// STATUS



if(data[2].trim() === admissionNumber){



student = {


name : data[1],

admissionNo : data[2],

course : data[3],

examDate : data[4],

subject : data[5],

result : data[6],

status : data[7]


};


// ================= STATUS CHECK =================

if(student.status.toUpperCase() !== "ACTIVE"){


document.body.innerHTML = `

<div class="result-card">


<img src="images/a2z-logo.png" width="120">


<h1>
A2Z TECHNICAL INSTITUTE
</h1>


<h2>
RESULT ACCESS RESTRICTED
</h2>


<p>
Your result is currently restricted.
Please contact institute office.
</p>


</div>

`;


return;


}


// COURSE CHECK


let courseName =
student.course.toUpperCase();



if(

courseName.includes("PDAME") ||

courseName.includes("PDDME")

){


isPDAME = true;


}





displayStudentDetails();




if(isPDAME){


document.getElementById(
"semesterSection"
).style.display="block";


document.getElementById(
"markResultSection"
).style.display="block";


document.getElementById(
"passFailSection"
).style.display="none";



loadSemesterResult();



}

else{


document.getElementById(
"semesterSection"
).style.display="none";


document.getElementById(
"markResultSection"
).style.display="none";


document.getElementById(
"passFailSection"
).style.display="block";



loadShortCourseResult();



}



return;



}



}





document.getElementById("studentInfo").innerHTML =

`
<p>Student Not Found</p>
`;



}

catch(error){


console.log(error);



document.getElementById("studentInfo").innerHTML =

`
<p>Unable to load result</p>
`;



}



}







// ================= DISPLAY STUDENT DETAILS =================


function displayStudentDetails(){


let html = `


<p>
<b>Name :</b> ${student.name}
</p>


<p>
<b>Admission No :</b> ${student.admissionNo}
</p>


<p>
<b>Course :</b> ${student.course}
</p>


`;




if(isPDAME){


html += `

<p>
<b>Batch :</b> ${student.examDate}
</p>

`;



}

else{


html += `

<p>
<b>Exam Date :</b> ${student.examDate}
</p>

`;



}




document.getElementById(
"studentInfo"
).innerHTML = html;



}






// ================= CSV CONVERTER =================


function convertCSV(csv){


let lines =
csv.trim().split("\n");



return lines.map(row => {


return row.split(",");


});


}
// ======================================================
// PART 2 : PDAME / PDDME SEMESTER RESULT SYSTEM
// ======================================================



// ================= LOAD SEMESTER RESULT =================


async function loadSemesterResult(){


try{


let response =
await fetch(SEMESTER_RESULTS_URL);



let csv =
await response.text();



let rows =
convertCSV(csv);




let semester =
document.getElementById(
"semesterSelect"
).value;



displaySemesterResult(rows, semester);



}

catch(error){


console.log(error);



document.getElementById(
"markTable"
).innerHTML =


`
<tr>
<td colspan="3">
Unable to load result
</td>
</tr>
`;



}



}






// ================= SEMESTER CHANGE =================


function changeSemester(){


loadSemesterResult();


}







// ================= DISPLAY PDAME RESULT =================


function displaySemesterResult(rows, semester){



let table = "";

let totalMark = 0;

let subjectCount = 0;





for(let i=1;i<rows.length;i++){



let data = rows[i];



// FORMAT:
//
// SL NO
// NAME
// ADMISSION NO
// COURSE
// BATCH
// SEMESTER
// SUBJECT 1
// SUBJECT 2
// SUBJECT 3
// SUBJECT 4
// SUBJECT 5



if(

data[2].trim() === student.admissionNo &&

data[5].trim() === semester

){



let subjects = [


{

name:"Communicative English And Computer Fundamentals",

mark:data[6]

},


{

name:"Basic Science And Mathematics",

mark:data[7]

},



{

name:"Hydraulics And Engine Technology",

mark:data[8]

},



{

name:"Forklift Operations And Maintenance",

mark:data[9]

},



{

name:"Engineering Drawing",

mark:data[10]

}



];






subjects.forEach(function(subject){



let mark =
Number(subject.mark);



if(!isNaN(mark)){



totalMark += mark;


subjectCount++;




table += `


<tr>


<td>
${subject.name}
</td>



<td>
${mark}
</td>



<td>
${calculateGrade(mark)}
</td>



</tr>



`;



}



});



}





}






if(table===""){


table =

`
<tr>

<td colspan="3">

No Result Found

</td>

</tr>

`;



}





document.getElementById(
"markTable"
).innerHTML = table;






// ================= TOTAL & PERCENTAGE =================



let maxMark =
subjectCount * 100;



let percentage = 0;



if(maxMark > 0){


percentage =
(totalMark / maxMark) * 100;


}






document.getElementById(
"totalMark"
).innerHTML =

totalMark + " / " + maxMark;






document.getElementById(
"percentage"
).innerHTML =

percentage.toFixed(2) + "%";







let finalStatus;



if(percentage >= 40){


finalStatus="PASS";


document.getElementById(
"finalResult"
).style.color="green";


}

else{


finalStatus="FAIL";


document.getElementById(
"finalResult"
).style.color="red";


}






document.getElementById(
"finalResult"
).innerHTML =


"OVERALL RESULT : " + finalStatus;




}






// ================= GRADE =================


function calculateGrade(mark){


if(mark>=90){

return "A+";

}

else if(mark>=80){

return "A";

}

else if(mark>=70){

return "B";

}

else if(mark>=60){

return "C";

}

else if(mark>=50){

return "D";

}

else{

return "F";

}


} 
// ======================================================
// PART 3 : SHORT COURSE RESULT + PDF DOWNLOAD
// ======================================================



// ================= SHORT COURSE RESULT =================


async function loadShortCourseResult(){


try{


let response =
await fetch(SHORT_COURSE_RESULTS_URL);



let csv =
await response.text();



let rows =
convertCSV(csv);



displayShortCourseResult(rows);



}

catch(error){


console.log(error);



document.getElementById(
"passFailTable"
).innerHTML =


`
<tr>

<td colspan="2">

Unable to load result

</td>

</tr>

`;



}



}








// ================= DISPLAY SHORT COURSE RESULT =================


function displayShortCourseResult(rows){



let table = "";

let overallResult = "PASS";





for(let i=1;i<rows.length;i++){



let data = rows[i];



// FORMAT:
//
// SL NO
// NAME
// ADMISSION NO
// COURSE
// EXAM DATE
// SUBJECT
// RESULT
// STATUS



if(data[2].trim() === student.admissionNo){



let subjectResult =
data[6].trim().toUpperCase();




if(subjectResult === "FAIL"){


overallResult = "FAIL";


}





let resultColor =

subjectResult==="PASS"
?
"green"
:
"red";





table += `


<tr>

<td>

${data[5]}

</td>


<td style="color:${resultColor};font-weight:bold">

${subjectResult}

</td>


</tr>


`;



}



}






if(table===""){


table =

`
<tr>

<td colspan="2">

No Result Found

</td>

</tr>

`;



}





document.getElementById(
"passFailTable"
).innerHTML = table;







document.getElementById(
"finalResult"
).innerHTML =

"OVERALL RESULT : " + overallResult;





document.getElementById(
"finalResult"
).style.color =

overallResult==="PASS"
?
"green"
:
"red";



}









// ======================================================
// PDF DOWNLOAD SYSTEM
// ======================================================



function downloadPDF(){



const { jsPDF } = window.jspdf;



let pdf = new jsPDF();





let logo = new Image();



logo.src = "images/a2z-logo.png";





logo.onload = function(){





// LOGO


pdf.addImage(

logo,

"PNG",

85,

10,

40,

40

);





pdf.setFontSize(16);



pdf.text(

"A2Z TECHNICAL INSTITUTE",

105,

65,

{

align:"center"

}

);






pdf.setFontSize(14);



pdf.text(

"STUDENT RESULT CARD",

105,

78,

{

align:"center"

}

);






pdf.setFontSize(11);



let y = 100;




pdf.text(

"Name : " + student.name,

20,

y

);



y += 10;




pdf.text(

"Admission No : " + student.admissionNo,

20,

y

);



y += 10;




pdf.text(

"Course : " + student.course,

20,

y

);






y += 10;




if(isPDAME){



pdf.text(

"Batch : " + student.examDate,

20,

y

);



y += 10;



pdf.text(

"Total Mark : " +

document.getElementById("totalMark").innerText,

20,

y

);



y += 10;




pdf.text(

"Percentage : " +

document.getElementById("percentage").innerText,

20,

y

);



}



else{



pdf.text(

"Exam Date : " + student.examDate,

20,

y

);



}






y += 20;




pdf.text(

document.getElementById("finalResult").innerText,

20,

y

);







pdf.save(

student.name + "_Result.pdf"

);



};




}
