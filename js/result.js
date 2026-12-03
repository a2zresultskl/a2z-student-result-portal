// ==========================================
// A2Z STUDENT RESULT PORTAL
// RESULT SYSTEM
// ==========================================


// Google Sheet CSV URL
// Next step-il ninte actual sheet URL add cheyyam

const sheetURL = "YOUR_GOOGLE_SHEET_CSV_URL";



let studentData = null;



// Page Load

window.onload = function(){


    loadStudentResult();


};




// Load Result

async function loadStudentResult(){


    let admissionNo = localStorage.getItem(
        "studentAdmissionNo"
    );



    if(!admissionNo){


        window.location.href="index.html";

        return;


    }



    try{


        const response = await fetch(sheetURL);


        const data = await response.text();



        const rows = data
        .split("\n")
        .map(row => row.split(","));



        findStudent(rows, admissionNo);



    }

    catch(error){


        document.getElementById("studentInfo").innerHTML =

        "<p>Unable to load result data</p>";



        console.log(error);



    }


}





// Find Student


function findStudent(rows, admissionNo){



    let headers = rows[0];



    for(let i=1;i<rows.length;i++){



        if(rows[i][0].trim() === admissionNo){



            studentData = rows[i];


            displayStudent(headers);


            return;


        }



    }



    document.getElementById("studentInfo").innerHTML =

    "<p>Student not found</p>";



}






// Display Student


function displayStudent(headers){



    document.getElementById("studentInfo").innerHTML = `


    <p><b>Name :</b> ${studentData[1]}</p>

    <p><b>Admission No :</b> ${studentData[0]}</p>

    <p><b>Course :</b> ${studentData[2]}</p>

    <p><b>Batch :</b> ${studentData[3]}</p>


    `;




    displayMarks(headers);



}







// Display Marks


function displayMarks(headers){



let table = "";

let total = 0;

let count = 0;




for(let i=4;i<headers.length;i++){



    if(headers[i] && studentData[i]){



        let mark = Number(studentData[i]);


        total += mark;

        count++;



        table += `


        <tr>

        <td>
        ${headers[i]}
        </td>


        <td>
        ${mark}
        </td>


        <td>
        ${getGrade(mark)}
        </td>


        </tr>


        `;



    }



}





document.getElementById("resultTable").innerHTML = table;




let percentage = 
(total/(count*100))*100;



document.getElementById("totalMark")
.innerHTML = total;



document.getElementById("percentage")
.innerHTML = percentage.toFixed(2)+"%";





let result = percentage >= 40 
? "PASS"
: "FAIL";



let resultBox = document.getElementById("finalResult");



resultBox.innerHTML =

"FINAL RESULT : "+result;



if(result==="PASS"){


resultBox.style.color="green";


}

else{


resultBox.style.color="red";


}





}








// Grade Calculation


function getGrade(mark){



if(mark>=90)
return "A+";


else if(mark>=80)
return "A";


else if(mark>=70)
return "B";


else if(mark>=60)
return "C";


else if(mark>=50)
return "D";


else
return "F";


}






// PDF Function Placeholder

function downloadPDF(){


alert(
"PDF module will be added in next step"
);


}
