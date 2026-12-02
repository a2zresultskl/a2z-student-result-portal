// ==============================================
// A2Z STUDENT RESULT PORTAL
// RESULT.JS V2.0
// PART 1
// STATUS + SEMESTER RESULT LOADING
// ==============================================


// ===============================
// GOOGLE SHEET CSV LINKS
// ===============================


// PASS / FAIL + STATUS SHEET

const statusSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";



// SEM 1 RESULT SHEET

const sem1SheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTo6Y5uupGDZ9jWYody4pmgMku_cHasO7sDyIh2PDnLLBpUmlm7-UxGbxO2pI0PHyIux_m8PvtCZJQE/pub?output=csv";



// SEM 2 RESULT SHEET

const sem2SheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT8PbCN18-Hw-ja1f7RDbvU9SQQ9c7cdAHzEIMBErrMGOHaAF6pSaO6OnGyUUHeNrfuX0scoKr9_et6/pub?output=csv";




// ===============================
// VARIABLES
// ===============================

let admissionNo =
localStorage.getItem("admissionNo") || "";


let studentData = [];

let selectedSemester = "SEM 1";

let finalResult = "";




// ===============================
// START
// ===============================

if(admissionNo===""){


document.getElementById("studentDetails").innerHTML =
"Admission Number Missing";


}

else{


checkStatus();


}





// ===============================
// CHECK STATUS FIRST
// ===============================

function checkStatus(){


fetch(statusSheetURL)


.then(response=>response.text())


.then(data=>{


let rows=parseCSV(data);



let found=false;



rows.forEach((row,index)=>{


if(index===0) return;



if(row[1] && row[1].trim().toUpperCase()
===
admissionNo.toUpperCase()){



found=true;



let status =
(row[7] || "ACTIVE")
.trim()
.toUpperCase();



if(status==="RESTRICTED"){


showRestricted();


}

else{


loadSemesterResult("SEM 1");


}



}



});



if(!found){


showMessage("No Result Found");


}



})


.catch(error=>{


console.log(error);


showMessage("Unable to load result");


});


}






// ===============================
// LOAD SEMESTER RESULT
// ===============================


function loadSemesterResult(semester){


selectedSemester = semester;



let sheetURL;



if(semester==="SEM 1"){


sheetURL = sem1SheetURL;


}


else if(semester==="SEM 2"){


sheetURL = sem2SheetURL;


}





fetch(sheetURL)


.then(response=>response.text())


.then(data=>{


let rows=parseCSV(data);



studentData=[];



let headers=rows[0];





rows.forEach((row,index)=>{


if(index===0) return;



if(row[1] &&
row[1].trim().toUpperCase()
===
admissionNo.toUpperCase()){



studentData.push({

headers:headers,

data:row


});



}



});





if(studentData.length>0){


displayStudent();


calculateResult();



}

else{


showMessage("Semester Result Not Found");


}



})


.catch(error=>{


console.log(error);


});


}






// ===============================
// SEMESTER CHANGE
// ===============================


function filterSemester(){


let semester =
document.getElementById("semesterSelect").value;



loadSemesterResult(semester);


}






// ===============================
// CSV PARSER
// ===============================


function parseCSV(text){


let lines=text.split(/\r?\n/);


let result=[];



lines.forEach(line=>{


if(line.trim()!==""){


result.push(line.split(","));


}


});


return result;


}






// ===============================
// RESTRICTED MESSAGE
// ===============================

function showRestricted(){


document.getElementById("resultArea").innerHTML=`

<div class="restricted-box">

<h2>🔒 RESULT RESTRICTED</h2>

<p>
Your result has been restricted by administration.
</p>

<p>
Please contact office.
</p>


</div>

`;



}






// ===============================
// COMMON MESSAGE
// ===============================

function showMessage(msg){


document.getElementById("studentDetails").innerHTML=
msg;


}
// ==============================================
// RESULT.JS V2.0
// PART 2
// RESULT CALCULATION + DISPLAY
// ==============================================



// ===============================
// DISPLAY STUDENT DETAILS
// ===============================

function displayStudent(){


let student = studentData[0].data;



document.getElementById("studentDetails").innerHTML = `


<div class="student-card">


<p><b>Name :</b> ${student[2]}</p>

<p><b>Admission No :</b> ${student[1]}</p>

<p><b>Course :</b> ${student[3]}</p>

<p><b>Batch :</b> ${student[4]}</p>

<p><b>Semester :</b> ${student[5]}</p>


</div>


`;



}







// ===============================
// CALCULATE RESULT
// ===============================


function calculateResult(){


let student = studentData[0].data;

let headers = studentData[0].headers;



let totalMark = 0;

let maxMark = 0;

let subjectCount = 0;


let subjectHTML = "";





// Subjects start from column 7

for(let i=6; i<headers.length; i++){



let subject = headers[i];


let mark = Number(student[i]) || 0;



if(subject.trim()!==""){



subjectCount++;



totalMark += mark;


maxMark += 100;




subjectHTML += `


<tr>


<td>
${subject}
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






let percentage =
((totalMark / maxMark) * 100).toFixed(2);






if(Number(percentage)>=50){


finalResult="PASS";


}

else{


finalResult="FAIL";


}







document.getElementById("fullResult").innerHTML = `


<h3>${selectedSemester} Subject Result</h3>


<table class="result-table">


<tr>

<th>
Subject
</th>


<th>
Mark
</th>


<th>
Grade
</th>


</tr>


${subjectHTML}


</table>


`;









document.getElementById("summary").innerHTML = `


<div class="summary-card">


<h3>RESULT SUMMARY</h3>


<p>

<b>Total Mark :</b>

${totalMark} / ${maxMark}

</p>



<p>

<b>Percentage :</b>

${percentage}%

</p>




<p>

<b>Final Result :</b>

<span class="${finalResult.toLowerCase()}">

${finalResult}

</span>


</p>



</div>


`;







}







// ===============================
// GRADE CALCULATION
// ===============================


function getGrade(mark){



mark=Number(mark);



if(mark>=90){

return "A+";

}

else if(mark>=80){

return "A";

}

else if(mark>=70){

return "B+";

}

else if(mark>=60){

return "B";

}

else if(mark>=50){

return "C";

}

else{

return "F";

}


}
// ==============================================
// RESULT.JS V2.0
// PART 3
// PDF DOWNLOAD SYSTEM
// ==============================================



function downloadPDF(){



if(studentData.length===0){


alert("No Result Available");


return;


}




if(!window.jspdf){


alert("PDF Library Missing");


return;


}




const {jsPDF}=window.jspdf;



let doc = new jsPDF();




let student = studentData[0].data;


let headers = studentData[0].headers;





// TITLE

doc.setFontSize(16);


doc.text(

"A2Z TECHNICAL INSTITUTE",

105,

15,

{align:"center"}

);



doc.setFontSize(12);


doc.text(

"Professional Diploma in Automobile Engineering",

105,

23,

{align:"center"}

);




doc.text(

selectedSemester+" RESULT",

105,

33,

{align:"center"}

);






// STUDENT DETAILS


doc.setFontSize(11);



doc.text(

"Name : "+student[2],

14,

50

);



doc.text(

"Admission No : "+student[1],

14,

58

);



doc.text(

"Course : "+student[3],

14,

66

);



doc.text(

"Batch : "+student[4],

14,

74

);








// TABLE DATA


let tableData=[];


let totalMark=0;


let maxMark=0;




for(let i=6;i<headers.length;i++){


let subject=headers[i];


let mark=Number(student[i]) || 0;



if(subject.trim()!==""){


totalMark += mark;


maxMark +=100;



tableData.push([

subject,

mark,

getGrade(mark)

]);


}



}








doc.autoTable({


startY:85,


head:[

[
"Subject",
"Mark",
"Grade"
]

],


body:tableData,


theme:"grid"



});








let percentage =
((totalMark/maxMark)*100).toFixed(2);



let result =
Number(percentage)>=50
?
"PASS"
:
"FAIL";






let y = doc.lastAutoTable.finalY + 20;





doc.text(

"Total Mark : "+totalMark+" / "+maxMark,

14,

y

);




doc.text(

"Percentage : "+percentage+"%",

14,

y+10

);





doc.text(

"Final Result : "+result,

14,

y+20

);







doc.save(

student[2]+"_"+selectedSemester+"_Result.pdf"

);



}
