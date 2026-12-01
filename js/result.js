// ==============================================
// A2Z STUDENT RESULT PORTAL
// RESULT.JS - PART 1
// STATUS RESTRICTION UPDATE
// ==============================================


// DETAILED RESULT SHEET

const detailedSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vR5iZpIE8sXGXmA_CZMGLuzkkRPRVmvuZ4PVGzbc8Nqu2G4tFc3BkmuBIXw0WSt8KBdfKYkNO1_p0nm/pub?output=csv";



// PASS / FAIL SHEET

const passFailSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";





let admissionNo = localStorage.getItem("admissionNo") || "";

let allResults = [];

let simpleResults = [];

let currentSemester = "SEM 1";

let isRestricted = false;







// ==============================================
// START
// ==============================================


if(admissionNo.trim()==""){


document.getElementById("studentDetails").innerHTML =
"Admission Number Missing";


}

else{


loadPassFailResult();


}









// ==============================================
// LOAD PASS FAIL SHEET FIRST
// CHECK STATUS
// ==============================================


function loadPassFailResult(){


fetch(passFailSheetURL)


.then(response=>response.text())


.then(data=>{


let rows=parseCSV(data);


simpleResults=[];



rows.forEach((col,index)=>{


if(index==0) return;



if(col[1] && col[1].trim()==admissionNo.trim()){



simpleResults.push({


slno:col[0],

admission:col[1],

name:col[2],

course:col[3],

examDate:col[4],

subject:col[5],

result:col[6],


// NEW STATUS COLUMN

status:col[7] || "ACTIVE"


});


}



});





// STATUS CHECK


if(simpleResults.length>0){


let status =
simpleResults[0].status
.toUpperCase()
.trim();

console.log("STATUS CHECK:", status);


if(status=="RESTRICTED"){


showRestricted();


return;


}



}




// If Active Continue Loading Result

loadDetailedResult();



})


.catch(error=>{


console.log(error);


loadDetailedResult();


});


}









// ==============================================
// RESTRICTED DISPLAY
// ==============================================


function showRestricted(){


document.getElementById("fullResult").style.display="none";


document.getElementById("summary").style.display="none";


document.getElementById("semesterBox").style.display="none";


document.getElementById("simpleResult").style.display="none";


document.getElementById("pdfButton").style.display="none";



document.getElementById("restrictionMessage").innerHTML = `


<div class="restricted-box">


<h2>🔒 RESULT RESTRICTED</h2>


<p>

Your result has been restricted by administration.

</p>


<p>

Please contact the office for further assistance.

</p>


</div>


`;



}









// ==============================================
// LOAD DETAILED RESULT SHEET
// ==============================================


function loadDetailedResult(){


fetch(detailedSheetURL)


.then(response=>response.text())


.then(data=>{


let rows=parseCSV(data);



allResults=[];



rows.forEach((col,index)=>{


if(index==0) return;



if(col[1] && col[1].trim()==admissionNo.trim()){



allResults.push({


slno:col[0],

admission:col[1],

name:col[2],

course:col[3],

batch:col[4],

semester:col[5],

subject:col[6],

maxMark:Number(col[7]) || 0,

mark:Number(col[8]) || 0


});


}



});





if(allResults.length>0){


showStudentDetails();


filterSemester();


}


else{


showPassFailResult();


}



})


.catch(error=>{


console.log(error);


showPassFailResult();


});


}









// ==============================================
// CSV PARSER
// ==============================================


function parseCSV(text){


let rows=[];


let lines=text.split(/\r?\n/);



lines.forEach(line=>{


if(line.trim()!=""){


rows.push(line.split(","));


}


});



return rows;


}
// ==============================================
// RESULT.JS - PART 2
// STUDENT DISPLAY + SEMESTER + RESULT
// ==============================================


// ==============================================
// STUDENT DETAILS
// ==============================================


function showStudentDetails(){


let student = allResults[0];


document.getElementById("studentDetails").innerHTML = `


<p><b>Name:</b> ${student.name}</p>

<p><b>Admission No:</b> ${student.admission}</p>

<p><b>Course:</b> ${student.course}</p>

<p><b>Batch:</b> ${student.batch}</p>


`;



}









// ==============================================
// PASS FAIL RESULT DISPLAY
// ==============================================


function showPassFailResult(){



if(simpleResults.length==0){


document.getElementById("studentDetails").innerHTML =
"No Result Found";


return;


}




document.getElementById("semesterBox").style.display="none";


document.getElementById("fullResult").style.display="none";



let student=simpleResults[0];



document.getElementById("studentDetails").innerHTML = `


<p><b>Name:</b> ${student.name}</p>

<p><b>Admission No:</b> ${student.admission}</p>

<p><b>Course:</b> ${student.course}</p>

<p><b>Exam Date:</b> ${student.examDate}</p>


`;





let subjectHTML="";


let finalStatus="PASS";





simpleResults.forEach(item=>{


subjectHTML += `


<p>

<b>${item.subject}</b> :

${item.result}

</p>


`;



if(item.result.toUpperCase()=="FAIL"){


finalStatus="FAIL";


}



});







document.getElementById("simpleResult").style.display="block";


document.getElementById("summary").innerHTML="";



document.getElementById("passFailStatus").innerHTML = `


${subjectHTML}


<hr>


FINAL RESULT : ${finalStatus}


`;



}









// ==============================================
// SEMESTER FILTER
// ==============================================


function filterSemester(){


let select=document.getElementById("semesterSelect");


if(!select) return;



currentSemester=select.value;



let semesterData = allResults.filter(item=>{


return normalizeSemester(item.semester)

===

normalizeSemester(currentSemester);



});




displayResult(semesterData);



}









// ==============================================
// SEMESTER FORMAT
// ==============================================


function normalizeSemester(value){


return String(value || "")

.toUpperCase()

.replace(/[^A-Z0-9]/g,"");


}









// ==============================================
// DISPLAY RESULT TABLE
// ==============================================


function displayResult(data){



let table=document.getElementById("resultTable");



table.innerHTML=`


<tr>

<th>Subject</th>

<th>Maximum Mark</th>

<th>Obtained Mark</th>

<th>Grade</th>

</tr>


`;





let total=0;


let maxTotal=0;





data.forEach(item=>{


total += item.mark;


maxTotal += item.maxMark;



table.innerHTML += `


<tr>


<td>${item.subject}</td>


<td>${item.maxMark}</td>


<td>${item.mark}</td>


<td>${calculateGrade(item.mark)}</td>


</tr>


`;



});







let percentage="0.00";



if(maxTotal>0){


percentage=((total/maxTotal)*100).toFixed(2);


}







let status = Number(percentage)>=50

?

"PASSED"

:

"FAILED";








document.getElementById("summary").innerHTML=`



<h3>${currentSemester} Result</h3>


<p><b>Overall Mark:</b> ${total}/${maxTotal}</p>


<p><b>Percentage:</b> ${percentage}%</p>


<p><b>Grade:</b> ${calculateGrade(percentage)}</p>


<p><b>Status:</b> ${status}</p>



`;



}









// ==============================================
// GRADE CALCULATION
// ==============================================


function calculateGrade(mark){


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
// RESULT.JS - PART 3
// PDF DOWNLOAD SYSTEM
// ==============================================



// ==============================================
// MAIN PDF FUNCTION
// ==============================================


function downloadPDF(){



if(allResults.length > 0){


downloadDetailedPDF();


}


else if(simpleResults.length > 0){


downloadPassFailPDF();


}


else{


alert("No Result Available");


}



}









// ==============================================
// DETAILED RESULT PDF
// ==============================================


function downloadDetailedPDF(){



if(!window.jspdf){


alert("PDF Library Missing");


return;


}



const {jsPDF}=window.jspdf;


let doc=new jsPDF();



let student=allResults[0];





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

currentSemester+" RESULT",

105,

33,

{align:"center"}

);







doc.setFontSize(11);



doc.text(

"Name : "+student.name,

14,

45

);



doc.text(

"Admission No : "+student.admission,

14,

53

);



doc.text(

"Course : "+student.course,

14,

61

);



doc.text(

"Batch : "+student.batch,

14,

69

);







let semesterData = allResults.filter(item=>{


return normalizeSemester(item.semester)

===

normalizeSemester(currentSemester);



});







let tableData=[];


let total=0;


let maxTotal=0;





semesterData.forEach(item=>{


total += item.mark;


maxTotal += item.maxMark;



tableData.push([


item.subject,

item.maxMark,

item.mark,

calculateGrade(item.mark)



]);



});









doc.autoTable({


startY:80,


head:[

[
"Subject",
"Maximum",
"Obtained",
"Grade"
]

],


body:tableData,


theme:"grid"


});









let percentage = "0.00";



if(maxTotal>0){


percentage=((total/maxTotal)*100).toFixed(2);


}






let y=doc.lastAutoTable.finalY+20;





doc.text(

"Overall Mark : "+total+" / "+maxTotal,

14,

y

);



doc.text(

"Percentage : "+percentage+"%",

14,

y+10

);



doc.text(

"Grade : "+calculateGrade(percentage),

14,

y+20

);



doc.text(

"Status : "+

(Number(percentage)>=50?"PASSED":"FAILED"),

14,

y+30

);







doc.save(

student.name+"_Result.pdf"

);



}









// ==============================================
// PASS FAIL PDF
// ==============================================


function downloadPassFailPDF(){



if(!window.jspdf){


alert("PDF Library Missing");


return;


}



const {jsPDF}=window.jspdf;


let doc=new jsPDF();



let student=simpleResults[0];







doc.setFontSize(16);



doc.text(

"A2Z TECHNICAL INSTITUTE",

105,

15,

{align:"center"}

);






doc.setFontSize(12);



doc.text(

"PASS / FAIL RESULT",

105,

25,

{align:"center"}

);






doc.setFontSize(11);



doc.text(

"Name : "+student.name,

14,

45

);



doc.text(

"Admission No : "+student.admission,

14,

53

);



doc.text(

"Course : "+student.course,

14,

61

);



doc.text(

"Exam Date : "+student.examDate,

14,

69

);








let tableData=[];


let finalStatus="PASS";





simpleResults.forEach(item=>{


tableData.push([

item.subject,

item.result

]);



if(item.result.toUpperCase()=="FAIL"){


finalStatus="FAIL";


}



});







doc.autoTable({


startY:80,


head:[

[
"Subject",
"Result"
]

],


body:tableData,


theme:"grid"


});







let y=doc.lastAutoTable.finalY+20;





doc.text(

"FINAL RESULT : "+finalStatus,

14,

y

);





doc.save(

student.name+"_PassFail_Result.pdf"

);



}
