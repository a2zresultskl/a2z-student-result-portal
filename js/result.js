
// A2Z Student Result Portal
// Google Sheet + PDF Result System


const sheetURL = 
"https://docs.google.com/spreadsheets/d/e/2PACX-1vR5iZpIE8sXGXmA_CZMGLuzkkRPRVmvuZ4PVGzbc8Nqu2G4tFc3BkmuBIXw0WSt8KBdfKYkNO1_p0nm/pub?output=csv";



let admissionNo = localStorage.getItem("admissionNo");

let studentResult = [];




// Fetch Google Sheet Data

fetch(sheetURL)

.then(response => response.text())

.then(data => {


    let rows = data.split("\n");


    rows.forEach((row,index)=>{


        if(index === 0) return;


        let col = row.split(",");



        if(col[1] == admissionNo){


            studentResult.push({

                slno: col[0],

                admission: col[1],

                name: col[2],

                course: col[3],

                batch: col[4],

                semester: col[5],

                subject: col[6],

                maxMark:Number(col[7]),

                mark:Number(col[8])

            });


        }


    });



    showResult(studentResult);



})

.catch(error=>{

    console.log(error);

});





// Display Result


function showResult(data){


    if(data.length === 0){


        document.getElementById("studentDetails").innerHTML =
        "<h3>No Result Found</h3>";

        return;


    }



    let student=data[0];



    document.getElementById("studentDetails").innerHTML = `


    <p><b>Name:</b> ${student.name}</p>

    <p><b>Admission No:</b> ${student.admission}</p>

    <p><b>Course:</b> ${student.course}</p>

    <p><b>Batch:</b> ${student.batch}</p>

    <p><b>Semester:</b> ${student.semester}</p>


    `;




    let table=document.getElementById("resultTable");


    let total=0;

    let maxTotal=0;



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



    let percentage=((total/maxTotal)*100).toFixed(2);



    document.getElementById("summary").innerHTML = `


    <h3>Overall Result</h3>

    <p><b>Total Mark:</b> ${total}/${maxTotal}</p>

    <p><b>Percentage:</b> ${percentage}%</p>

    <p><b>Overall Grade:</b> ${calculateGrade(percentage)}</p>


    `;



}




// Grade Calculation


function calculateGrade(mark){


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






// PDF DOWNLOAD FUNCTION


function downloadPDF(){


    const { jsPDF } = window.jspdf;


    let doc = new jsPDF();



    doc.setFontSize(16);

    doc.text("A2Z Professional Diploma in Automobile Engineering",10,15);


    doc.setFontSize(14);

    doc.text("Student Result",10,25);



    let student=studentResult[0];



    doc.setFontSize(11);


    doc.text(`Name: ${student.name}`,10,40);

    doc.text(`Admission No: ${student.admission}`,10,50);

    doc.text(`Course: ${student.course}`,10,60);

    doc.text(`Batch: ${student.batch}`,10,70);




    let tableData=[];



    studentResult.forEach(item=>{


        tableData.push([

            item.subject,

            item.maxMark,

            item.mark,

            calculateGrade(item.mark)

        ]);


    });



    doc.autoTable({


        startY:80,

        head:[["Subject","Maximum","Obtained","Grade"]],

        body:tableData


    });




    let total=studentResult.reduce((sum,x)=>sum+x.mark,0);


    let max=studentResult.reduce((sum,x)=>sum+x.maxMark,0);



    let percentage=((total/max)*100).toFixed(2);



    doc.text(

    `Total: ${total}/${max}   Percentage: ${percentage}%`,

    10,

    doc.lastAutoTable.finalY + 20

    );



    doc.save("A2Z_Result.pdf");


}
