// A2Z Student Result Portal
// Google Sheet Data Fetch


const sheetURL = 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vR5iZpIE8sXGXmA_CZMGLuzkkRPRVmvuZ4PVGzbc8Nqu2G4tFc3BkmuBIXw0WSt8KBdfKYkNO1_p0nm/pub?output=csv";



let admissionNo = localStorage.getItem("admissionNo");



fetch(sheetURL)

.then(response => response.text())

.then(data => {


    let rows = data.split("\n");


    let resultData = [];


    rows.forEach((row,index)=>{


        if(index === 0) return;


        let column = row.split(",");



        if(column[1] === admissionNo){


            resultData.push({

                slno: column[0],

                admission: column[1],

                name: column[2],

                course: column[3],

                batch: column[4],

                semester: column[5],

                subject: column[6],

                maxMark: Number(column[7]),

                obtained: Number(column[8])

            });


        }


    });



    displayResult(resultData);



})

.catch(error=>{

    console.log(error);

});





function displayResult(data){


    if(data.length === 0){


        document.getElementById("studentDetails").innerHTML =
        "No Result Found";


        return;

    }



    let student = data[0];



    document.getElementById("studentDetails").innerHTML = `


    <p><b>Name:</b> ${student.name}</p>

    <p><b>Admission No:</b> ${student.admission}</p>

    <p><b>Course:</b> ${student.course}</p>

    <p><b>Batch:</b> ${student.batch}</p>

    <p><b>Semester:</b> ${student.semester}</p>


    `;




    let table = document.getElementById("resultTable");



    let total = 0;

    let maxTotal = 0;



    data.forEach(subject=>{


        total += subject.obtained;

        maxTotal += subject.maxMark;



        table.innerHTML += `


        <tr>

        <td>${subject.subject}</td>

        <td>${subject.maxMark}</td>

        <td>${subject.obtained}</td>

        <td>${calculateGrade(subject.obtained)}</td>

        </tr>


        `;


    });



    let percentage = ((total/maxTotal)*100).toFixed(2);



    document.getElementById("summary").innerHTML = `


    <h3>Overall Result</h3>

    <p><b>Total Mark:</b> ${total} / ${maxTotal}</p>

    <p><b>Percentage:</b> ${percentage}%</p>

    <p><b>Overall Grade:</b> ${calculateGrade(percentage)}</p>


    `;



}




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
