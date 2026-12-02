// ==============================================
// A2Z STUDENT RESULT PORTAL
// RESULT.JS V3.0
// PART 1
// LOAD + STATUS + SEMESTER SYSTEM
// ==============================================


// ===============================
// GOOGLE SHEETS CSV URL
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


let studentData = [];


let selectedSemester = "SEM 1";


let currentStudent = null;



// ===============================
// START
// ===============================


window.onload = function(){


if(admissionNo===""){


document.getElementById("studentDetails").innerHTML =
"Admission Number Missing";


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



if(row[1] && 
row[1].trim().toUpperCase()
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

.catch(err=>{


console.log(err);


showMessage("Unable to load result");


});



}






// ===============================
// LOAD SEMESTER RESULT
// ===============================


function loadSemesterResult(semester){


selectedSemester = semester;



document.getElementById("fullResult").innerHTML =
"Loading Result...";


document.getElementById("summary").innerHTML =
"";



let url = "";



if(semester==="SEM 1"){


url = sem1SheetURL;


}



if(semester==="SEM 2"){


url = sem2SheetURL;


}




fetch(url)

.then(res=>res.text())

.then(data=>{


let rows=parseCSV(data);



let headers=rows[0];



studentData=[];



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


currentStudent = studentData[0];


displayStudent();


displayResult();



}

else{


showMessage("Semester Result Not Found");


}



})

.catch(err=>{


console.log(err);


showMessage("Result Loading Error");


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


let rows=[];


let lines=text.split(/\r?\n/);



lines.forEach(line=>{


if(line.trim()!==""){


rows.push(
line.split(",")
);


}



});



return rows;


}






// ===============================
// RESTRICTED
// ===============================


function showRestricted(){


document.getElementById("resultArea").innerHTML = `


<div class="restricted-box">


<h2>
🔒 RESULT RESTRICTED
</h2>


<p>
Your result has been restricted by administration.
</p>


<p>
Please contact office.
</p>


</div>


`;


}





function showMessage(msg){


document.getElementById("studentDetails").innerHTML =
msg;


}
// ==============================================
// A2Z STUDENT RESULT PORTAL
// RESULT.JS V3.0
// PART 2
// DISPLAY + CALCULATION + PDF
// ==============================================



// ===============================
// DISPLAY STUDENT DETAILS
// ===============================


function displayStudent(){


let student = currentStudent.data;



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
// DISPLAY RESULT
// ===============================


function displayResult(){


let student = currentStudent.data;

let headers = currentStudent.headers;



let totalMark = 0;

let maxMark = 0;


let table = "";





for(let i=6;i<headers.length;i++){



let subject = headers[i];


let mark = Number(student[i]) || 0;



if(subject.trim() !== ""){



totalMark += mark;


maxMark += 100;



table += `


<tr>


<td>${subject}</td>


<td>${mark}</td>


<td>${getGrade(mark)}</td>


</tr>


`;



}



}






let percentage = 0;



if(maxMark>0){


percentage =
((totalMark/maxMark)*100).toFixed(2);


}






let result = "";



if(Number(percentage)>=50){


result="PASS";


}

else{


result="FAIL";


}





document.getElementById("fullResult").innerHTML = `



<h3>${selectedSemester} Subject Result</h3>



<table>


<tr>


<th>Subject</th>

<th>Mark</th>

<th>Grade</th>


</tr>



${table}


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

<span class="${result.toLowerCase()}">

${result}

</span>

</p>



</div>



`;



}









// ===============================
// GRADE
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









// ===============================
// PDF DOWNLOAD
// ===============================


function downloadPDF(){



if(!currentStudent){


alert("No Result Available");


return;


}



if(!window.jspdf){


alert("PDF Library Missing");


return;


}



const {jsPDF}=window.jspdf;



let doc=new jsPDF();




let student=currentStudent.data;

let headers=currentStudent.headers;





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






let pdfTable=[];


let total=0;

let maximum=0;




for(let i=6;i<headers.length;i++){


let subject=headers[i];


let mark=Number(student[i]) || 0;



if(subject.trim()!==""){



total += mark;

maximum +=100;



pdfTable.push([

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


body:pdfTable,


theme:"grid"



});







let percentage =
((total/maximum)*100).toFixed(2);



let final =
Number(percentage)>=50
?
"PASS"
:
"FAIL";






let y =
doc.lastAutoTable.finalY+20;





doc.text(

"Total Mark : "+total+" / "+maximum,

14,

y

);



doc.text(

"Percentage : "+percentage+"%",

14,

y+10

);



doc.text(

"Final Result : "+final,

14,

y+20

);







doc.save(

student[2]+"_"+selectedSemester+"_Result.pdf"

);



}
