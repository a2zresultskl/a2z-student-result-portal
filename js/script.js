// A2Z Student Result Portal

const sheetURL = 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vR5iZpIE8sXGXmA_CZMGLuzkkRPRVmvuZ4PVGzbc8Nqu2G4tFc3BkmuBIXw0WSt8KBdfKYkNO1_p0nm/pub?output=csv";



function searchResult(){

    let admissionNo = document.getElementById("admissionNo").value;


    if(admissionNo.trim() === ""){

        alert("Please Enter Admission Number");
        return;

    }


    localStorage.setItem("admissionNo", admissionNo);


    window.location.href = "result.html";


}



// Grade Calculation

function calculateGrade(mark){

    if(mark >= 90){
        return "A+";
    }
    else if(mark >= 80){
        return "A";
    }
    else if(mark >= 70){
        return "B+";
    }
    else if(mark >= 60){
        return "B";
    }
    else if(mark >= 50){
        return "C";
    }
    else{
        return "F";
    }

}
