// ==============================================
// A2Z STUDENT RESULT PORTAL
// FINAL RESULT.JS V4.0
// STATUS + SEM1 + SEM2 + PDF
// ==============================================


// ===============================
// GOOGLE SHEET LINKS
// ===============================


const statusSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";


const sem1SheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTo6Y5uupGDZ9jWYody4pmgMku_cHasO7sDyIh2PDnLLBpUmlm7-UxGbxO2pI0PHyIux_m8PvtCZJQE/pub?output=csv";


const sem2SheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT8PbCN18-Hw-ja1f7RDbvU9SQQ9c7cdAHzEIMBErrMGOHaAF6pSaO6OnGyUUHeNrfuX0scoKr9_et6/pub?output=csv";



// ===============================
// VARIABLES
// ===============================


let admissionNo =
localStorage.getItem("admissionNo");


let selectedSemester="SEM 1";


let currentStudent=null;



// ===============================
// START
// ===============================


window.onload=function(){


if(!admissionNo){


showMessage("Admission Number Missing");


return;


}


checkStatus();


};





// ===============================
// STATUS CHECK
// ===============================


function checkStatus(){


fetch(statusSheetURL)

.then(res=>res.text())

.then(data=>{


let rows=parseCSV(data);


let found=false;



rows.forEach((row,index)=>{


if(index===0) return;



// Admission No column

if(row[1] &&
row[1].trim().toUpperCase()
===
admissionNo.toUpperCase()){



found=true;



let status =
(row[7] || "ACTIVE")
.trim()
.toUpperCase();



if(status==="ACTIVE"){


loadSemesterResult("SEM 1");


}

else{


showRestricted();


}



}



});




if(!found){


showMessage("Result Not Found");


}



});



}





// ===============================
// LOAD SEM RESULT
// ===============================


function loadSemesterResult(semester){


selectedSemester=semester;



let url;



if(semester==="SEM 1"){


url=sem1SheetURL;


}


if(semester==="SEM 2"){


url=sem2SheetURL;


}




fetch(url)

.then(res=>res.text())

.then(data=>{


let rows=parseCSV(data);


let headers=rows[0];



let found=null;



rows.forEach((row,index)=>{


if(index===0)return;



if(row[1] &&
row[1].trim().toUpperCase()
===
admissionNo.toUpperCase()){


found={

headers:headers,

data:row

};


}



});




if(found){


currentStudent=found;


displayResult();


}

else{


showMessage("Semester Result Not Found");


}



});



}






// ===============================
// SEM CHANGE
// ===============================


function filterSemester(){


let sem =
document.getElementById("semesterSelect").value;


loadSemesterResult(sem);


}







// ===============================
// DISPLAY RESULT
// ===============================


function displayResult(){


let student=currentStudent.data;

let headers=currentStudent.headers;



document.getElementById("studentDetails").innerHTML=`

<div class="student-card">

<p><b>Name :</b> ${student[2]}</p>

<p><b>Admission No :</b> ${student[1]}</p>

<p><b>Course :</b> ${student[3]}</p>

<p><b>Batch :</b> ${student[4]}</p>

<p><b>Semester :</b> ${student[5]}</p>


</div>

`;




let table="";


let total=0;

let max=0;




for(let i=6;i<headers.length;i++){


let subject=headers[i];


let mark=Number(student[i]) || 0;



if(subject.trim()!=""){


total+=mark;

max+=100;



table+=`

<tr>

<td>${subject}</td>

<td>${mark}</td>

<td>${getGrade(mark)}</td>


</tr>


`;



}



}




let percentage =
((total/max)*100).toFixed(2);



let result =
percentage>=50 ? "PASS":"FAIL";






document.getElementById("fullResult").innerHTML=`

<h3>${selectedSemester} RESULT</h3>


<table>


<tr>

<th>Subject</th>

<th>Mark</th>

<th>Grade</th>

</tr>


${table}


</table>


`;






document.getElementById("summary").innerHTML=`

<div class="summary-card">


<h3>RESULT SUMMARY</h3>


<p>Total Mark : ${total}/${max}</p>


<p>Percentage : ${percentage}%</p>


<p>

Final Result :

<b class="${result.toLowerCase()}">

${result}

</b>

</p>


</div>

`;



}







// ===============================
// GRADE
// ===============================


function getGrade(mark){


if(mark>=90)return "A+";

if(mark>=80)return "A";

if(mark>=70)return "B+";

if(mark>=60)return "B";

if(mark>=50)return "C";


return "F";


}





// ===============================
// PDF
// ===============================


function downloadPDF(){


if(!currentStudent){

alert("No Result");

return;

}



const {jsPDF}=window.jspdf;


let doc=new jsPDF();


let student=currentStudent.data;


let headers=currentStudent.headers;



doc.text(

"A2Z TECHNICAL INSTITUTE",

105,

15,

{align:"center"}

);



doc.text(

selectedSemester+" RESULT",

105,

30,

{align:"center"}

);




doc.text(

"Name : "+student[2],

15,

50

);



let data=[];


let total=0;

let max=0;



for(let i=6;i<headers.length;i++){


let mark=Number(student[i])||0;


if(headers[i]){


total+=mark;

max+=100;


data.push([

headers[i],

mark,

getGrade(mark)

]);


}


}




doc.autoTable({

startY:65,

head:[["Subject","Mark","Grade"]],

body:data

});



let percentage=((total/max)*100).toFixed(2);



doc.text(

"Total : "+total+"/"+max,

15,

doc.lastAutoTable.finalY+15

);



doc.text(

"Percentage : "+percentage+"%",

15,

doc.lastAutoTable.finalY+25

);



doc.save(

student[2]+"_"+selectedSemester+".pdf"

);



}






// ===============================
// CSV
// ===============================


function parseCSV(text){


return text
.trim()
.split("\n")
.map(row=>row.split(","));


}






function showRestricted(){


document.getElementById("resultArea").innerHTML=`

<div class="restricted-box">

<h2>RESULT RESTRICTED</h2>

<p>Contact Office</p>

</div>

`;



}




function showMessage(msg){


document.getElementById("studentDetails").innerHTML=msg;


}
