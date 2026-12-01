// =====================================
// A2Z STUDENT RESULT PORTAL
// Google Sheet + Semester Filter + PDF
// =====================================


const sheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vR5iZpIE8sXGXmA_CZMGLuzkkRPRVmvuZ4PVGzbc8Nqu2G4tFc3BkmuBIXw0WSt8KBdfKYkNO1_p0nm/pub?output=csv";


let admissionNo = localStorage.getItem("admissionNo");

let allResults = [];

let currentSemester = "SEM 1";




// LOAD GOOGLE SHEET DATA

fetch(sheetURL)

.then(response => response.text())

.then(data => {


    let rows = data.split("\n");


    rows.forEach((row,index)=>{


        if(index === 0) return;


        let col = row.split(",");



        if(col[1] == admissionNo){


            allResults.push({

                slno: col[0],

                admission: col[1],

                name: col[2],

                course: col[3],

                batch: col[4],

                semester: col[5].trim(),

                subject: col[6],

                maxMark: Number(col[7]),

                mark: Number(col[8])

            });


        }


    });



    showStudentDetails();


    filterSemester();



})

.catch(error=>{

    console.log(error);

});








// STUDENT DETAILS

function showStudentDetails(){


    if(allResults.length == 0){


        document.getElementById("studentDetails").innerHTML =
        "No Result Found";


        return;

    }



    let student = allResults[0];



    document.getElementById("studentDetails").innerHTML = `


    <p><b>Name:</b> ${student.name}</p>

    <p><b>Admission No:</b> ${student.admission}</p>

    <p><b>Course:</b> ${student.course}</p>

    <p><b>Batch:</b> ${student.batch}</p>


    `;


}








// SEMESTER FILTER


function filterSemester(){


    currentSemester =
    document.getElementById("semesterSelect").value;



    let semesterData = allResults.filter(item => {


        let sheetSem = item.semester
        .toUpperCase()
        .replace(/\s+/g,'')
        .trim();



        let selectedSem = currentSemester
        .toUpperCase()
        .replace(/\s+/g,'')
        .trim();



        return sheetSem == selectedSem;


    });



    displayResult(semesterData);



}









// DISPLAY RESULT


function displayResult(data){



    let table =
    document.getElementById("resultTable");



    table.innerHTML = `


    <tr>

    <th>Subject</th>

    <th>Maximum Mark</th>

    <th>Obtained Mark</th>

    <th>Grade</th>

    </tr>


    `;



    let total = 0;

    let maxTotal = 0;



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





    let percentage = 0;


    if(maxTotal > 0){

        percentage =
        ((total/maxTotal)*100).toFixed(2);

    }




    document.getElementById("summary").innerHTML = `


    <h3>${currentSemester} Result</h3>


    <p><b>Total Mark:</b> ${total}/${maxTotal}</p>


    <p><b>Percentage:</b> ${percentage}%</p>


    <p><b>Grade:</b> ${calculateGrade(percentage)}</p>


    `;



}








// GRADE CALCULATION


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








// PDF DOWNLOAD


function downloadPDF(){


    const { jsPDF } = window.jspdf;


    let doc = new jsPDF();



    let student = allResults[0];



    doc.setFontSize(16);


    doc.text(
    "A2Z Professional Diploma in Automobile Engineering",
    10,
    15
    );



    doc.setFontSize(12);


    doc.text(
    `${currentSemester} Result`,
    10,
    25
    );



    doc.text(
    `Name: ${student.name}`,
    10,
    40
    );


    doc.text(
    `Admission No: ${student.admission}`,
    10,
    50
    );




    let semesterData = allResults.filter(item => {


        return item.semester
        .toUpperCase()
        .replace(/\s+/g,'')
        ==
        currentSemester
        .toUpperCase()
        .replace(/\s+/g,'');


    });




    let tableData=[];



    semesterData.forEach(item=>{


        tableData.push([

            item.subject,

            item.maxMark,

            item.mark,

            calculateGrade(item.mark)

        ]);


    });





    doc.autoTable({

        startY:65,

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





    doc.save(
    student.name+"_"+currentSemester+"_Result.pdf"
    );



}
