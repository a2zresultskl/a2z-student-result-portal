// ======================================================
// A2Z STUDENT RESULT PORTAL
// FINAL RESULT SYSTEM
// PART 1 : DATA LOADING & COURSE DETECTION
// ======================================================


// ================= GOOGLE SHEET LINKS =================


// Student Details Sheet

const STUDENT_DETAILS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";


// Semester Result Sheet (PDAME / PDDME)

const SEMESTER_RESULTS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTo6Y5uupGDZ9jWYody4pmgMku_cHasO7sDyIh2PDnLLBpUmlm7-UxGbxO2pI0PHyIux_m8PvtCZJQE/pub?output=csv";


// Short Course Result Sheet

const SHORT_COURSE_RESULTS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT8PbCN18-Hw-ja1f7RDbvU9SQQ9c7cdAHzEIMBErrMGOHaAF6pSaO6OnGyUUHeNrfuX0scoKr9_et6/pub?output=csv";




// ================= GLOBAL VARIABLES =================


let student = {};

let courseType = "";

let admissionNumber = "";




// ================= PAGE LOAD =================


window.onload = function(){


    admissionNumber =
    localStorage.getItem("studentAdmissionNo");



    if(!admissionNumber){


        window.location.href="index.html";

        return;

    }



    getStudentDetails();


};





// ================= GET STUDENT DETAILS =================


async function getStudentDetails(){


try{


let response =
await fetch(STUDENT_DETAILS_URL);



let csv =
await response.text();



let rows =
convertCSV(csv);




for(let i=1;i<rows.length;i++){


let data = rows[i];



// Admission No Column

if(data[0].trim() === admissionNumber){



student = {


    admissionNo : data[0],

    name : data[1],

    course : data[2],

    type : data[3],

    batch : data[4],

    examDate : data[5]


};




courseType =
student.type.toUpperCase();




displayStudent();



checkCourseType();



return;



}



}




document.getElementById("studentInfo").innerHTML =
"<p>Student Not Found</p>";




}

catch(error){


console.log(error);



document.getElementById("studentInfo").innerHTML =
"<p>Unable to load result</p>";



}



}







// ================= DISPLAY STUDENT DETAILS =================


function displayStudent(){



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




// Semester Course

if(courseType === "SEMESTER"){


html += `


<p>
<b>Batch :</b> ${student.batch}
</p>


`;

}


// Other Courses

else{


html += `


<p>
<b>Exam Date :</b> ${student.examDate}
</p>


`;

}



document.getElementById("studentInfo").innerHTML = html;



}








// ================= COURSE TYPE CHECK =================


function checkCourseType(){



if(courseType === "SEMESTER"){



// PDAME / PDDME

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


// Forklift / Trailer / Crane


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
// PART 2 : SEMESTER RESULT SYSTEM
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




displaySemesterResult(
rows,
semester
);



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







// ================= CHANGE SEMESTER =================


function changeSemester(){


loadSemesterResult();


}








// ================= DISPLAY MARK RESULT =================



function displaySemesterResult(rows, semester){



let table = "";



let totalMark = 0;

let subjectCount = 0;




for(let i=1;i<rows.length;i++){



let data = rows[i];




// Column Format:

// Admission No | Semester | Subject | Mark



if(

data[0].trim() === student.admissionNo &&

data[1].trim() === semester

){



let mark =
Number(data[3]);



totalMark += mark;


subjectCount++;




let grade =
calculateGrade(mark);




table += `



<tr>


<td>

${data[2]}

</td>



<td>

${mark}

</td>



<td>

${grade}

</td>



</tr>



`;



}



}





if(table === ""){


table = `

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





// Total & Percentage


let maxMark =
subjectCount * 100;



let percentage =

(totalMark / maxMark) * 100;






document.getElementById(
"totalMark"
).innerHTML =

totalMark + " / " + maxMark;





document.getElementById(
"percentage"
).innerHTML =

percentage.toFixed(2) + "%";







let finalResult;



if(percentage >= 40){


finalResult = "PASS";


document.getElementById(
"finalResult"
).style.color="green";



}

else{


finalResult = "FAIL";


document.getElementById(
"finalResult"
).style.color="red";


}





document.getElementById(
"finalResult"
).innerHTML =

"FINAL RESULT : " + finalResult;



}









// ================= GRADE CALCULATION =================



function calculateGrade(mark){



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

return "F";



}
// ======================================================
// PART 3 : SHORT COURSE + PDF GENERATION
// ======================================================




// ================= LOAD SHORT COURSE RESULT =================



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







// ================= DISPLAY PASS FAIL RESULT =================



function displayShortCourseResult(rows){



let table = "";

let finalStatus = "PASS";




for(let i=1;i<rows.length;i++){



let data = rows[i];



// Admission No | Subject | Result


if(data[0].trim() === student.admissionNo){



let result =
data[2].trim().toUpperCase();




if(result === "FAIL"){


finalStatus = "FAIL";


}





let color =

result === "PASS"

? "green"

: "red";





table += `


<tr>


<td>
${data[1]}
</td>


<td style="color:${color};font-weight:600">

${result}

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

"FINAL RESULT : " + finalStatus;





document.getElementById(
"finalResult"
).style.color =

finalStatus === "PASS"

? "green"

: "red";



}









// ======================================================
// PDF DOWNLOAD SYSTEM
// ======================================================



async function downloadPDF(){



const { jsPDF } = window.jspdf;



let pdf = new jsPDF();





// Logo

let logo =
new Image();


logo.src =
"images/a2z-logo.png";";



logo.onload = function(){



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
60,
{align:"center"}
);




pdf.setFontSize(14);


pdf.text(
"STUDENT RESULT CARD",
105,
72,
{align:"center"}
);






pdf.setFontSize(11);



let y = 90;




pdf.text(
"Name : " + student.name,
20,
y
);


y += 8;



pdf.text(
"Admission No : " + student.admissionNo,
20,
y
);



y += 8;



pdf.text(
"Course : " + student.course,
20,
y
);




y += 8;




if(courseType==="SEMESTER"){


pdf.text(
"Batch : " + student.batch,
20,
y
);


y += 8;



pdf.text(
"Semester : " +
document.getElementById("semesterSelect").value,
20,
y
);



y += 15;



pdf.text(
"Total Mark : " +
document.getElementById("totalMark").innerText,
20,
y
);


y += 8;



pdf.text(
"Percentage : " +
document.getElementById("percentage").innerText,
20,
y
);



y += 10;



}

else{


pdf.text(
"Exam Date : " + student.examDate,
20,
y
);


y += 15;


}





pdf.text(
document.getElementById("finalResult").innerText,
20,
y
);





pdf.save(

student.name +
"_Result.pdf"

);



};



}
