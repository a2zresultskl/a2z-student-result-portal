// ==========================================
// A2Z STUDENT RESULT PORTAL
// LOGIN SYSTEM
// ==========================================


const loginForm = document.getElementById("loginForm");



loginForm.addEventListener("submit", function(event){


    event.preventDefault();



    let admissionNo = document
        .getElementById("admissionNo")
        .value
        .trim();



    // Empty Check

    if(admissionNo === ""){


        alert("Please Enter Admission Number");


        return;


    }



    // Store Admission Number

    localStorage.setItem(
        "studentAdmissionNo",
        admissionNo
    );



    // Move to Result Page

    window.location.href = "result.html";



});
