// ==============================================
// A2Z STUDENT RESULT PORTAL
// RESULT.JS V6.3 FINAL
// PART 1/3
// CONNECTION + SEARCH ENGINE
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
localStorage.getItem("admissionNo") || "";


let selectedSemester="SEM 1";


let currentStudent=null;


let statusResultData=[];




// ===============================
// PAGE LOAD
// ===============================

window.onload=function(){


if(admissionNo===""){


showMessage("Admission Number Missing");


return;


}


startLoading();


checkStatus();


};




// ===============================
// LOADING
// ===============================


function startLoading(){


let loader=document.getElementById("loading");


if(loader){

loader.style.display="block";

}


}



function stopLoading(){


let loader=document.getElementById("loading");


if(loader){

loader.style.display="none";

}


}






// ===============================
// CHECK STATUS SHEET
// ===============================

function checkStatus(){



fetch(statusSheetURL)


.then(res=>res.text())


.then(data=>{


let rows=parseCSV(data);


let found=false;


statusResultData=[];



rows.forEach((row,index)=>{


if(index===0)return;



// COLUMN C = ADMISSION NUMBER


if(row[2] &&

row[2].trim().toUpperCase()
===
admissionNo.trim().toUpperCase()

){


found=true;


statusResultData.push(row);



let status=(row[7] || "ACTIVE")
.trim()
.toUpperCase();



if(status==="RESTRICTED"){


showRestricted();


return;


}




loadSemesterResult("SEM 1");



}



});




if(!found){


stopLoading();


showMessage("Result Not Found");


}



})


.catch(error=>{


console.log(error);


stopLoading();


showMessage("Unable to load result");


});


}







// ===============================
// LOAD SEMESTER RESULT
// ===============================

function loadSemesterResult(semester){


selectedSemester=semester;


let url="";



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



if(row[2] &&

row[2].trim().toUpperCase()
===
admissionNo.trim().toUpperCase()

){


found={

headers:headers,

data:row

};


}



});





if(found){


currentStudent=found;


stopLoading();


displayResult();



}

else{


if(statusResultData.length>0){


displayStatusResult();


}

else{


showMessage("Result Not Found");


}


stopLoading();


}



})


.catch(error=>{


console.log(error);


stopLoading();


showMessage("Error Loading Result");


});



}







// ===============================
// SEMESTER CHANGE
// ===============================

function filterSemester(){


let sem=document.getElementById("semesterSelect").value;


startLoading();


currentStudent=null;


loadSemesterResult(sem);



}






// ===============================
// CSV PARSER
// ===============================

function parseCSV(text){


return text

.trim()

.split(/\r?\n/)

.map(row=>row.split(","));


}
// ==============================================
// A2Z STUDENT RESULT PORTAL
// RESULT.JS V6.3 FINAL
// PART 2/3
// DISPLAY + CALCULATION
// ==============================================


// ===============================
// DISPLAY MARK RESULT
// ===============================

function displayResult(){


let student=currentStudent.data;

let headers=currentStudent.headers;



document.getElementById("studentDetails").innerHTML=`


<div class="student-card">


<p><b>Name :</b> ${student[1]}</p>


<p><b>Admission No :</b> ${student[2]}</p>


<p><b>Course :</b> ${student[3]}</p>


<p><b>Batch :</b> ${student[4]}</p>


<p><b>Semester :</b> ${student[5]}</p>


</div>


`;





let tableHTML="";


let total=0;


let max=0;



for(let i=6;i<headers.length;i++){



let subject=headers[i];


let mark=Number(student[i]) || 0;



if(subject && subject.trim()!==""){


total += mark;


max += 100;



tableHTML += `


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



let finalResult=

percentage>=50

?

"PASS"

:

"FAIL";






document.getElementById("fullResult").innerHTML=`


<h3>${selectedSemester} RESULT</h3>


<table class="result-table">


<tr>

<th>SUBJECT</th>

<th>MARK</th>

<th>GRADE</th>

</tr>


${tableHTML}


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


<span class="${finalResult.toLowerCase()}">

${finalResult}

</span>


</p>



</div>


`;



}








// ===============================
// STATUS RESULT DISPLAY
// ===============================

function displayStatusResult(){



let student=statusResultData[0];


let html="";


let finalStatus="PASS";



statusResultData.forEach(row=>{


html+=`


<tr>


<td>${row[5]}</td>


<td>${row[6]}</td>


</tr>


`;



if(row[6] && row[6].toUpperCase()=="FAIL"){


finalStatus="FAIL";


}



});







document.getElementById("studentDetails").innerHTML=`


<div class="student-card">


<p><b>Name :</b> ${student[1]}</p>


<p><b>Admission No :</b> ${student[2]}</p>


<p><b>Course :</b> ${student[3]}</p>


<p><b>Exam Date :</b> ${student[4]}</p>


</div>


`;








document.getElementById("fullResult").innerHTML=`


<h3>RESULT</h3>


<table class="result-table">


<tr>

<th>SUBJECT</th>

<th>RESULT</th>

</tr>


${html}


</table>


`;







document.getElementById("summary").innerHTML=`


<div class="summary-card">


<h3>FINAL RESULT</h3>


<h2>${finalStatus}</h2>


</div>


`;



}








// ===============================
// GRADE SYSTEM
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
// A2Z STUDENT RESULT PORTAL
// RESULT.JS V6.3 FINAL
// PART 3/3
// PDF + FINAL FUNCTIONS
// ==============================================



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



let width=doc.internal.pageSize.getWidth();

let height=doc.internal.pageSize.getHeight();



let date=new Date().toLocaleDateString();



// Load logo safely


let logo=new Image();


logo.src="./a2z-logo.png";



logo.onload=function(){


createPDF(doc,logo,date,width,height);


};



logo.onerror=function(){


createPDF(doc,null,date,width,height);


};



}





// ===============================
// CREATE PDF
// ===============================

function createPDF(doc,logo,date,width,height){



// ADD LOGO IF AVAILABLE


if(logo){


doc.addImage(

logo,

"PNG",

75,

10,

60,

25

);


}





// HEADER


doc.setFontSize(16);



doc.text(

"A2Z TECHNICAL INSTITUTE",

width/2,

45,

{

align:"center"

}

);





// COURSE FROM SHEET


let course="";


if(currentStudent){


course=currentStudent.data[3] || "";


}



doc.setFontSize(11);



doc.text(

course,

width/2,

53,

{

align:"center"

}

);





doc.setFontSize(14);



doc.text(

"STUDENT RESULT CARD",

width/2,

65,

{

align:"center"

}

);







// ===============================
// MARK RESULT
// ===============================


if(currentStudent){



let student=currentStudent.data;


let headers=currentStudent.headers;



doc.rect(

12,

75,

186,

45

);





doc.setFontSize(11);



doc.text(

"Name : "+student[1],

18,

88

);



doc.text(

"Admission No : "+student[2],

18,

96

);



doc.text(

"Course : "+student[3],

18,

104

);



doc.text(

"Batch : "+student[4],

18,

112

);






let tableData=[];


let total=0;


let max=0;




for(let i=6;i<headers.length;i++){



let subject=headers[i];


let mark=Number(student[i]) || 0;



if(subject && subject.trim()!==""){



total+=mark;


max+=100;



tableData.push([

subject,

mark,

getGrade(mark)

]);


}


}






doc.autoTable({


startY:135,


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






let percentage=((total/max)*100).toFixed(2);



let result=

percentage>=50

?

"PASS"

:

"FAIL";






let y=doc.lastAutoTable.finalY+20;



doc.text(

"TOTAL MARK : "+total+"/"+max,

18,

y

);



doc.text(

"PERCENTAGE : "+percentage+"%",

18,

y+10

);



doc.text(

"FINAL RESULT : "+result,

18,

y+20

);





doc.text(

"Authorized Signature",

140,

y+45

);



doc.line(

140,

y+50,

190,

y+50

);



}





// ===============================
// FOOTER
// ===============================


doc.setFontSize(9);



doc.text(

"Generated by A2Z Student Result Portal",

width/2,

height-20,

{

align:"center"

}

);



doc.text(

"Date : "+date,

width/2,

height-14,

{

align:"center"

}

);





doc.save(

"A2Z_Result_Card.pdf"

);



}







// ===============================
// RESTRICTED
// ===============================

function showRestricted(){



stopLoading();



let area=document.getElementById("resultArea");


if(area){


area.innerHTML=`


<div class="restricted-box">


<h2>RESULT RESTRICTED</h2>


<p>Please contact office.</p>


</div>


`;

}


}







// ===============================
// MESSAGE
// ===============================

function showMessage(msg){


stopLoading();



let area=document.getElementById("studentDetails");



if(area){


area.innerHTML=`


<div class="message-box">

${msg}

</div>


`;

}


}
