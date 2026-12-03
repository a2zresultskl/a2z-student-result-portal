// ======================================================
// A2Z STUDENT RESULT PORTAL
// RESULT SYSTEM
// PART 1 : STUDENT DATA LOADING
// ======================================================


// GOOGLE SHEET LINKS

const STUDENT_DETAILS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";


const SEMESTER_RESULTS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTo6Y5uupGDZ9jWYody4pmgMku_cHasO7sDyIh2PDnLLBpUmlm7-UxGbxO2pI0PHyIux_m8PvtCZJQE/pub?output=csv";


const SHORT_COURSE_RESULTS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT8PbCN18-Hw-ja1f7RDbvU9SQQ9c7cdAHzEIMBErrMGOHaAF6pSaO6OnGyUUHeNrfuX0scoKr9_et6/pub?output=csv";



let student = {};

let admissionNumber = "";

let isPDAME = false;



// PAGE LOAD

window.onload = function(){

    admissionNumber =
    localStorage.getItem("studentAdmissionNo");


    if(!admissionNumber){

        window.location.href="index.html";
        return;

    }


    loadStudentDetails();

};




// LOAD STUDENT DETAILS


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


// COLUMN:
// SL NO | NAME | ADMISSION NO | COURSE | EXAM DATE | SUBJECT | RESULT | STATUS


if(data[2].trim() === admissionNumber){



student = {


name:data[1],

admissionNo:data[2],

course:data[3],

examDate:data[4],

subject:data[5],

result:data[6],

status:data[7]

};



if(
student.course.toUpperCase()=="PDAME" ||
student.course.toUpperCase()=="PDDME"
){

isPDAME=true;

}



displayStudentDetails();



if(isPDAME){

loadSemesterResult();

}

else{

loadShortCourseResult();

}



return;


}



}



document.getElementById("studentInfo").innerHTML =
"<p>Student Not Found</p>";



}

catch(error){


console.log(error);


document.getElementById("studentInfo").innerHTML =
"<p>Unable to load data</p>";


}


}






// DISPLAY DETAILS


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



document.getElementById("studentInfo").innerHTML = html;



}





// CSV CONVERTER


function convertCSV(csv){


return csv.trim().split("\n").map(row=>{


return row.split(",");


});


}
// ======================================================
// PART 2 : PDAME SEMESTER RESULT SYSTEM
// ======================================================



// LOAD SEMESTER RESULT


async function loadSemesterResult(){


try{


let response =
await fetch(SEMESTER_RESULTS_URL);


let csv =
await response.text();


let rows =
convertCSV(csv);



let semester =
document.getElementById("semesterSelect").value;



displaySemesterResult(rows, semester);



}

catch(error){


console.log(error);


document.getElementById("markTable").innerHTML =

`
<tr>
<td colspan="3">
Unable to load result
</td>
</tr>
`;

}


}







// CHANGE SEMESTER


function changeSemester(){


loadSemesterResult();


}







// DISPLAY SEMESTER RESULT


function displaySemesterResult(rows, semester){


let table = "";

let total = 0;

let count = 0;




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

["Communicative English And Computer Fundamentals",data[6]],

["Basic Science And Mathematics",data[7]],

["Hydraulics And Engine Technology",data[8]],

["Forklift Operations And Maintenance",data[9]],

["Engineering Drawing",data[10]]

];





subjects.forEach(function(item){



let mark = Number(item[1]);



if(!isNaN(mark)){


total += mark;

count++;



table += `


<tr>

<td>
${item[0]}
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


table = `

<tr>

<td colspan="3">

No Result Found

</td>

</tr>

`;



}





document.getElementById("markTable").innerHTML =
table;






// TOTAL & PERCENTAGE


let maxMark = count * 100;


let percentage = 0;



if(maxMark > 0){

percentage =
(total/maxMark)*100;

}




document.getElementById("totalMark").innerHTML =

total + " / " + maxMark;




document.getElementById("percentage").innerHTML =

percentage.toFixed(2)+"%";






if(percentage >=40){


document.getElementById("finalResult").innerHTML =

"FINAL RESULT : PASS";


document.getElementById("finalResult").style.color="green";


}

else{


document.getElementById("finalResult").innerHTML =

"FINAL RESULT : FAIL";


document.getElementById("finalResult").style.color="red";


}




}






// GRADE SYSTEM


function calculateGrade(mark){


if(mark>=90)
return "A+";


else if(mark>=80)
return "A";


else if(mark>=70)
return "B";


else if(mark>=60)
return "C";


else if(mark>=50)
return "D";


else
return "F";


}
// ======================================================
// PART 3 : SHORT COURSE RESULT + PDF DOWNLOAD
// ======================================================



// LOAD SHORT COURSE RESULT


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



document.getElementById("passFailTable").innerHTML =

`
<tr>
<td colspan="2">
Unable to load result
</td>
</tr>
`;

}



}







// DISPLAY SHORT COURSE RESULT


function displayShortCourseResult(rows){


let table = "";

let finalStatus="PASS";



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



let result =
data[6].trim().toUpperCase();



if(result==="FAIL"){

finalStatus="FAIL";

}



table += `


<tr>

<td>
${data[5]}
</td>


<td style="font-weight:600;color:${result==="PASS"?"green":"red"}">

${result}

</td>


</tr>


`;



}



}





if(table===""){


table=

`
<tr>

<td colspan="2">

No Result Found

</td>

</tr>

`;



}





document.getElementById("passFailTable").innerHTML =
table;




document.getElementById("finalResult").innerHTML =

"FINAL RESULT : "+finalStatus;



document.getElementById("finalResult").style.color =

finalStatus==="PASS" ? "green":"red";



}









// ======================================================
// PDF DOWNLOAD SYSTEM
// ======================================================



async function downloadPDF(){



const {jsPDF} = window.jspdf;


let pdf = new jsPDF();



// LOGO


let logo = new Image();


logo.src="images/a2z-logo.png";



logo.onload=function(){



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
77,

{
align:"center"
}

);




pdf.setFontSize(11);



let y=95;



pdf.text(

"Name : "+student.name,

20,
y

);



y+=10;



pdf.text(

"Admission No : "+student.admissionNo,

20,
y

);



y+=10;



pdf.text(

"Course : "+student.course,

20,
y

);





y+=10;



if(isPDAME){



pdf.text(

"Batch : "+student.examDate,

20,
y

);


y+=10;


pdf.text(

"Total : "+document.getElementById("totalMark").innerText,

20,
y

);



y+=10;


pdf.text(

"Percentage : "+document.getElementById("percentage").innerText,

20,
y

);



}

else{



pdf.text(

"Exam Date : "+student.examDate,

20,
y

);



}





y+=20;



pdf.text(

document.getElementById("finalResult").innerText,

20,
y

);





pdf.save(

student.name+"_Result.pdf"

);



};



}
