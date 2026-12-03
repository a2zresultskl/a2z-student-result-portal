// ======================================
// A2Z LOGIN SYSTEM - FIXED VERSION
// ======================================


const studentSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";



function loginStudent(){


let admissionNo = document
.getElementById("admissionNo")
.value
.trim()
.toUpperCase();



let message =
document.getElementById("message");



if(admissionNo===""){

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



.then(res=>res.text())



.then(csv=>{


console.log(csv);



let rows = csv.split("\n");



let found = null;



for(let i=1;i<rows.length;i++){



let col = rows[i]
.split(",")
.map(x=>x.trim().replace(/"/g,""));



console.log(col);



if(
col[2] &&
col[2].toUpperCase()
===
admissionNo
){


found={

name:col[1],

admissionNo:col[2],

course:col[3],

examDate:col[4],

subject:col[5],

result:col[6],

status:col[7]

};


break;


}



});





if(!found){


message.innerHTML=
`
<div class="alert alert-error">
Student Not Found
</div>
`;

return;


}




if(
found.status
.toUpperCase()
!=="ACTIVE"
){


message.innerHTML=
`
<div class="alert alert-warning">
Result Access Restricted
</div>
`;

return;


}





localStorage.setItem(
"studentData",
JSON.stringify(found)
);



window.location.href="result.html";




})


.catch(err=>{


console.log(err);


message.innerHTML=
`
<div class="alert alert-error">
Google Sheet Connection Error
</div>
`;



});



}
