// =====================================
// A2Z STUDENT RESULT PORTAL
// FINAL RESULT JS
// =====================================


const sheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vR5iZpIE8sXGXmA_CZMGLuzkkRPRVmvuZ4PVGzbc8Nqu2G4tFc3BkmuBIXw0WSt8KBdfKYkNO1_p0nm/pub?output=csv";


let admissionNo = localStorage.getItem("admissionNo");

let allResults = [];

let currentSemester = "SEM 1";





// ================= FETCH DATA =================


fetch(sheetURL)

.then(response => response.text())

.then(data => {


let rows = data.split("\n");


rows.forEach((row,index)=>{


if(index===0) return;


let col=row.split(",");



if(col[1] && col[1].trim()==admissionNo.trim()){



allResults.push({

slno:col[0],

admission:col[1],

name:col[2],

course:col[3],

batch:col[4],

semester:col[5],

subject:col[6],

maxMark:Number(col[7]),

mark:Number(col[8])

});


}



});



showStudentDetails();

filterSemester();



})

.catch(error=>{

console.log(error);

});









// ================= STUDENT DETAILS =================


function showStudentDetails(){


if(allResults.length==0){

document.getElementById("studentDetails").innerHTML=
"No Result Found";

return;

}



let student=allResults[0];


document.getElementById("studentDetails").innerHTML=`

<p><b>Name:</b> ${student.name}</p>

<p><b>Admission No:</b> ${student.admission}</p>

<p><b>Course:</b> ${student.course}</p>

<p><b>Batch:</b> ${student.batch}</p>

`;



}









// ================= SEMESTER FILTER =================


function filterSemester(){


currentSemester=
document.getElementById("semesterSelect").value;



let semesterData=allResults.filter(item=>{


return normalizeSemester(item.semester)
==
normalizeSemester(currentSemester);



});



displayResult(semesterData);



}









// ================= NORMALIZE SEM =================


function normalizeSemester(value){


return value

.toString()

.toUpperCase()

.replace(/[^A-Z0-9]/g,'');


}









// ================= DISPLAY RESULT =================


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





let percentage=0;


if(maxTotal>0){

percentage=((total/maxTotal)*100).toFixed(2);

}




document.getElementById("summary").innerHTML=`

<h3>${currentSemester} Result</h3>

<p><b>Total Mark:</b> ${total}/${maxTotal}</p>

<p><b>Percentage:</b> ${percentage}%</p>

<p><b>Overall Grade:</b> ${calculateGrade(percentage)}</p>

<p><b>Status:</b> ${percentage>=50 ? "PASSED":"FAILED"}</p>


`;



}









// ================= GRADE =================


function calculateGrade(mark){


if(mark>=90)

return "A+";


else if(mark>=80)

return "A";


else if(mark>=70)

return "B+";


else if(mark>=60)

return "B";


else if(mark>=50)

return "C";


else

return "F";


}









// ================= PDF DOWNLOAD =================


function downloadPDF(){



const {jsPDF}=window.jspdf;


let doc=new jsPDF();



let student=allResults[0];



doc.setFontSize(16);


doc.text(

"A2Z Professional Diploma in Automobile Engineering",

10,

15

);



doc.setFontSize(12);


doc.text(

currentSemester+" Result",

10,

25

);



doc.text(

"Name : "+student.name,

10,

40

);



doc.text(

"Admission No : "+student.admission,

10,

50

);



doc.text(

"Course : "+student.course,

10,

60

);



doc.text(

"Batch : "+student.batch,

10,

70

);






let semesterData=allResults.filter(item=>{


return normalizeSemester(item.semester)
==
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

startY:85,

head:[

[
"Subject",
"Maximum",
"Obtained",
"Grade"
]

],

body:tableData

});






let percentage=((total/maxTotal)*100).toFixed(2);



let y=doc.lastAutoTable.finalY+20;



doc.text(

"Total Mark : "+total+"/"+maxTotal,

10,

y

);



doc.text(

"Percentage : "+percentage+"%",

10,

y+10

);



doc.text(

"Overall Grade : "+calculateGrade(percentage),

10,

y+20

);



doc.text(

"Status : "+(percentage>=50?"PASSED":"FAILED"),

10,

y+30

);





doc.save(

student.name+"_"+currentSemester+"_Result.pdf"

);



}
