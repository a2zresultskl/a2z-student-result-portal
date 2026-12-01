// ==============================================
// A2Z ADMIN PANEL
// STUDENT STATUS MANAGEMENT
// ==============================================



// ==============================================
// ADMIN SECURITY CHECK
// ==============================================


if(sessionStorage.getItem("adminLogin") !== "true"){


window.location.href = "admin.html";


}







// GOOGLE SHEET URL

const adminSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";





let selectedStudent = null;







// ==============================================
// FIND STUDENT
// ==============================================


function findStudent(){



let admission = document
.getElementById("studentAdmission")
.value
.trim();



let info = document
.getElementById("studentInfo");





if(admission==""){


info.innerHTML =
"Please Enter Admission Number";


return;


}






fetch(adminSheetURL)


.then(response=>response.text())


.then(data=>{


let rows=parseCSV(data);


let found=false;





rows.forEach((col,index)=>{



if(index==0) return;



if(col[1] && col[1].trim()==admission){



found=true;




selectedStudent={


admission:col[1],

name:col[2],

course:col[3],

examDate:col[4],

subject:col[5],

result:col[6],

status:col[7] || "ACTIVE"


};







info.innerHTML = `


<div class="student-card">


<h3>Student Details</h3>


<p><b>Name:</b> ${selectedStudent.name}</p>


<p><b>Admission No:</b> ${selectedStudent.admission}</p>


<p><b>Course:</b> ${selectedStudent.course}</p>


<p><b>Status:</b> ${selectedStudent.status}</p>


</div>


`;





document.getElementById("statusControl")
.style.display="block";



document.getElementById("newStatus")
.value =
selectedStudent.status.toUpperCase();



}




});







if(!found){



info.innerHTML =
"No Student Found";


document.getElementById("statusControl")
.style.display="none";


}



})

.catch(error=>{


console.log(error);


info.innerHTML =
"Error Loading Data";


});



}









// ==============================================
// UPDATE STATUS
// ==============================================


function updateStatus(){



if(selectedStudent==null){


alert("Please Search Student First");


return;


}





let newStatus =
document.getElementById("newStatus")
.value;





alert(

"Status Change Requested : "

+

selectedStudent.admission

+

" → "

+

newStatus

);



// Google Apps Script connection will be added here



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
// LOGOUT
// ==============================================


function adminLogout(){



sessionStorage.removeItem(
"adminLogin"
);



window.location.href =
"admin.html";



}
