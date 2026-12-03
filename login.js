// ======================================
// A2Z STUDENT RESULT PORTAL V2
// LOGIN SYSTEM (UPDATED)
// ======================================


// STUDENT DETAILS SHEET CSV LINK

const studentSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";




// LOGIN FUNCTION

function loginStudent(){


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



    .then(response => response.text())



    .then(data => {



        let rows =
        data.split("\n")
        .slice(1);



        let student = null;



        rows.forEach(row => {



            let columns =
            row.split(",")
            .map(item => item.trim());



            let sheetAdmission =
            columns[2]
            ?.toUpperCase();




            if(sheetAdmission === admissionNo){



                student = {


                    name:
                    columns[1],


                    admissionNo:
                    columns[2],


                    course:
                    columns[3],


                    batch:
                    columns[4],


                    semester:
                    columns[5],


                    result:
                    columns[6],


                    status:
                    columns[7]



                };



            }



        });






        // STUDENT NOT FOUND


        if(student === null){



            message.innerHTML =

            `
            <div class="alert alert-error">

            Student Not Found

            </div>
            `;


            return;


        }





        // STATUS CHECK



        if(
        student.status
        .toUpperCase()
        !==
        "ACTIVE"
        ){



            message.innerHTML =

            `
            <div class="alert alert-warning">

            Result Access Restricted

            </div>
            `;



            return;


        }







        // SAVE DATA


        localStorage.setItem(

            "studentData",

            JSON.stringify(student)

        );






        // REDIRECT


        window.location.href =
        "result.html";





    })





    .catch(error => {



        console.log(error);



        message.innerHTML =

        `
        <div class="alert alert-error">

        Unable to connect Google Sheet

        </div>
        `;



    });




}
