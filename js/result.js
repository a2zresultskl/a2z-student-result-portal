// ==============================================
// A2Z STUDENT RESULT PORTAL
// RESULT.JS V5.0
// PART 1
// STATUS + SEM RESULT ENGINE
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


let statusResultData=[];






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


statusResultData=[];



rows.forEach((row,index)=>{


if(index===0) return;



// Admission No

if(row[1] &&

row[1].trim().toUpperCase()

===

admissionNo.toUpperCase())

{



found=true;


statusResultData.push(row);



let status =

(row[7] || "ACTIVE")

.trim()

.toUpperCase();



if(status==="ACTIVE"){


loadSemesterResult("SEM 1");


}



}



});





if(!found){


showMessage("Result Not Found");


return;


}





// If no detailed mark result

setTimeout(()=>{


if(currentStudent===null && statusResultData.length>0){


displayStatusResult();


}


},1500);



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



selectedSemester=semester;



let sheetURL;



if(semester==="SEM 1"){


sheetURL=sem1SheetURL;


}



if(semester==="SEM 2"){


sheetURL=sem2SheetURL;


}





fetch(sheetURL)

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

admissionNo.toUpperCase())

{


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


});



}








// ===============================
// SEMESTER CHANGE
// ===============================


function filterSemester(){


let sem=

document.getElementById("semesterSelect").value;



currentStudent=null;



loadSemesterResult(sem);


}






// ===============================
// CSV PARSER
// ===============================


function parseCSV(text){


return text

.trim()

.split("\n")

.map(row=>row.split(","));


}
// ==============================================
// A2Z STUDENT RESULT PORTAL
// RESULT.JS V5.0
// PART 2
// DISPLAY + PDF
// ==============================================




// ===============================
// MARK RESULT DISPLAY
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



if(subject && subject.trim()!==""){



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




let percentage=0;


if(max>0){

percentage=((total/max)*100).toFixed(2);

}




let result=

percentage>=50

?

"PASS"

:

"FAIL";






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


<p>
<b>Total Mark :</b>
${total}/${max}
</p>


<p>
<b>Percentage :</b>
${percentage}%
</p>


<p>
<b>Final Result :</b>

<span class="${result.toLowerCase()}">

${result}

</span>

</p>


</div>


`;




}








// ===============================
// PASS FAIL ONLY DISPLAY
// ===============================


function displayStatusResult(){



let html="";


let name=statusResultData[0][2];


let course=statusResultData[0][3];





statusResultData.forEach(row=>{


html+=`

<tr>


<td>${row[5]}</td>


<td>${row[6]}</td>


</tr>


`;



});






document.getElementById("studentDetails").innerHTML=`


<div class="student-card">


<p><b>Name :</b> ${name}</p>


<p><b>Course :</b> ${course}</p>


</div>


`;







document.getElementById("fullResult").innerHTML=`


<h3>RESULT</h3>


<table>


<tr>

<th>Subject</th>

<th>Status</th>


</tr>


${html}


</table>


`;






document.getElementById("summary").innerHTML=`


<div class="summary-card">


<h3>FINAL RESULT</h3>


<p>

<b>STATUS : PASS</b>

</p>


</div>


`;



}








// ===============================
// GRADE
// ===============================


function getGrade(mark){


mark=Number(mark);



if(mark>=90)

return "A+";


if(mark>=80)

return "A";


if(mark>=70)

return "B+";


if(mark>=60)

return "B";


if(mark>=50)

return "C";



return "F";


}








// ===============================
// PDF DOWNLOAD
// ===============================


function downloadPDF(){

if(!window.jspdf){

alert("PDF Library Missing");
return;

}


const {jsPDF}=window.jspdf;


let doc=new jsPDF();

let pageWidth = doc.internal.pageSize.getWidth();

let today = new Date().toLocaleDateString();




// ================= HEADER =================


doc.setFontSize(18);

doc.text(
"A2Z TECHNICAL INSTITUTE",
pageWidth/2,
20,
{align:"center"}
);


doc.setFontSize(11);

doc.text(
"Professional Diploma in Automobile Engineering",
pageWidth/2,
28,
{align:"center"}
);



doc.setFontSize(14);

doc.text(
"STUDENT RESULT CARD",
pageWidth/2,
40,
{align:"center"}
);





// ================= STUDENT DETAILS =================


let startY=55;



doc.setFontSize(12);


if(currentStudent){


let student=currentStudent.data;


doc.text(
"Name : "+student[2],
15,
startY
);


doc.text(
"Admission No : "+student[1],
15,
startY+8
);


doc.text(
"Course : "+student[3],
15,
startY+16
);



doc.text(
"Batch : "+student[4],
15,
startY+24
);



doc.text(
"Semester : "+student[5],
15,
startY+32
);



// ================= MARK RESULT PDF =================



let headers=currentStudent.headers;


let tableData=[];


let total=0;

let max=0;



for(let i=6;i<headers.length;i++){


let mark=Number(student[i])||0;


if(headers[i]){


total+=mark;

max+=100;



tableData.push([

headers[i],

mark,

getGrade(mark)

]);


}


}





doc.autoTable({


startY:startY+45,


head:[

[
"SUBJECT",
"MARK",
"GRADE"
]

],


body:tableData,


theme:"grid"



});





let percentage=

((total/max)*100).toFixed(2);



let result=

percentage>=50

?

"PASS"

:

"FAIL";





let y=doc.lastAutoTable.finalY+20;



doc.text(

"TOTAL MARK : "+total+"/"+max,

15,

y

);



doc.text(

"PERCENTAGE : "+percentage+"%",

15,

y+8

);



doc.text(

"FINAL RESULT : "+result,

15,

y+16

);



}






// ================= PASS FAIL ONLY PDF =================



else if(statusResultData.length>0){



let name=statusResultData[0][2];

let course=statusResultData[0][3];



doc.text(
"Name : "+name,
15,
55
);


doc.text(
"Course : "+course,
15,
65
);



let table=[];



statusResultData.forEach(row=>{


table.push([

row[5],

row[6]

]);


});




doc.autoTable({


startY:80,


head:[

[
"SUBJECT",
"RESULT"
]

],


body:table,


theme:"grid"


});





doc.text(

"FINAL RESULT : PASS",

15,

doc.lastAutoTable.finalY+20

);



}





// ================= FOOTER =================



let footerY = 285;


doc.setFontSize(9);


doc.text(

"Generated by A2Z Student Result Portal",

pageWidth/2,

footerY,

{align:"center"}

);



doc.text(

"Date : "+today,

pageWidth/2,

footerY+6,

{align:"center"}

);




doc.save(

"A2Z_Student_Result.pdf"

);


}






// ===============================
// MESSAGE
// ===============================


function showMessage(msg){


document.getElementById("studentDetails").innerHTML=msg;


}
