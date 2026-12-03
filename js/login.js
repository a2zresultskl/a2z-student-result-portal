// ==========================================
// A2Z STUDENT RESULT PORTAL
// LOGIN SYSTEM - FINAL UPDATED
// ==========================================


// GOOGLE SHEET CSV LINK

const studentSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";





// LOGIN FUNCTION

function loginStudent(){


console.log("Login button clicked");



let admissionNo = 
document.getElementById("admissionNo")
.value
.trim()
.toUpperCase();



let message =
document.getElementById("message");



if(admissionNo === ""){


message.innerHTML =
`
<div class="alert alert-error">
Enter Admission Number
</div>
`;

return;


}




message.innerHTML =
`
<div class="loader"></div>
`;





fetch(studentSheetURL)



.then(response=>{


if(!response.ok){

throw new Error("Google Sheet not loading");

}


return response.text();


})



.then(csv=>{


console.log("Google Sheet Loaded");



let rows =
csv.split(/\r?\n/);



let student=null;



for(let i=1;i<rows.length;i++){



let columns =
rows[i]
.split(",")
.map(value=>
value
.replace(/"/g,"")
.trim()
);



console.log(columns);




let sheetAdmission =
columns[2]
?
columns[2]
.trim()
.toUpperCase()
:
"";




if(
sheetAdmission === admissionNo
){



student={


name: columns[1] || "",


admissionNo: columns[2] || "",


course: columns[3] || "",


examDate: columns[4] || "",


subject: columns[5] || "",


result: columns[6] || "",


status: columns[7] || ""



};



break;


}



}






if(student===null){



message.innerHTML =
`
<div class="alert alert-error">

Student Not Found

</div>
`;

return;


}





console.log("Student Found",student);






if(
student.status
.trim()
.toUpperCase()
!=="ACTIVE"

){



message.innerHTML =
`
<div class="alert alert-warning">

Result Access Restricted

</div>
`;

return;


}






// SAVE STUDENT DATA


localStorage.setItem(

"studentData",

JSON.stringify(student)

);






// REDIRECT


window.location.href =
"result.html";




})




.catch(error=>{


console.error(error);



message.innerHTML =
`
<div class="alert alert-error">

Google Sheet Connection Error

</div>
`;



});



}




console.log("LOGIN JS LOADED");
