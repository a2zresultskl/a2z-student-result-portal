// ======================================
// A2Z STUDENT RESULT PORTAL
// LOGIN SYSTEM - UPDATED VERSION
// ======================================


// GOOGLE SHEET (STUDENT DETAILS)

const studentSheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vT763S5Y_gyrmZq8QjX94W9gUgwcGqEXCa2nr18mLdqWfALq9luGeE8sQwSSw0E0j3dB_2JSxJPDa5Q/pub?output=csv";



// LOGIN FUNCTION

function loginStudent(){


    console.log("Login button clicked");


    const admissionInput =
    document.getElementById("admissionNo");


    const message =
    document.getElementById("message");



    let admissionNo =
    admissionInput.value
    .trim()
    .toUpperCase();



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

            throw new Error("Sheet connection failed");

        }


        return response.text();


    })



    .then(data=>{


        console.log("Google Sheet Loaded");



        let rows =
        data.split("\n");



        let student = null;




        for(let i=1;i<rows.length;i++){



            let columns =
            rows[i]
            .split(",")
            .map(
            item=>item
            .replace(/"/g,"")
            .trim()
            );



            let sheetAdmission =
            columns[2]
            ?.toUpperCase();




            if(sheetAdmission === admissionNo){



                student = {


                    name: columns[1],

                    admissionNo: columns[2],

                    course: columns[3],

                    examDate: columns[4],

                    subject: columns[5],

                    result: columns[6],

                    status: columns[7]


                };


                break;


            }



        }




        if(student === null){



            message.innerHTML =
            `
            <div class="alert alert-error">
            Student Not Found
            </div>
            `;


            return;


        }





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




        localStorage.setItem(
            "studentData",
            JSON.stringify(student)
        );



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


// CHECK FILE LOADING

console.log("LOGIN JS LOADED");
