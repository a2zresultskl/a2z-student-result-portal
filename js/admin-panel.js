// ==============================================
// A2Z ADMIN PANEL
// STUDENT STATUS MANAGEMENT
// ==============================================



const adminSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";



let selectedStudent = null;





// ==============================================
// CHECK ADMIN LOGIN
// ==============================================


if(sessionStorage.getItem("adminLogin") !== "true"){


window.location.href="admin.html";


}








// ==============================================
// FIND STUDENT
// ==============================================


function findStudent(){


let admission =
document.getElementById("studentAdmission")
.value
.trim();



let info =
document.getElementById("studentInfo");




if(admission==""){


info.innerHTML =
"Enter Admission Number";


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

status:col[7] || "ACTIVE"


};



info.innerHTML=`


<h3>Student Details</h3>


<p><b>Name:</b> ${selectedStudent.name}</p>


<p><b>Admission No:</b> ${selectedStudent.admission}</p>


<p><b>Status:</b> ${selectedStudent.status}</p>


`;



document.getElementById("statusControl").style.display="block";


}



});





if(!found){


info.innerHTML =
"No Student Found";


document.getElementById("statusControl").style.display="none";


}



})

.catch(error=>{


console.log(error);


info.innerHTML =
"Error Loading Data";


});


}








// ==============================================
// UPDATE STATUS (COMING NEXT)
// ==============================================


function updateStatus(){


alert(
"Status Update Connection will be added using Google Apps Script"
);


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


sessionStorage.removeItem("adminLogin");


window.location.href="admin.html";


}
