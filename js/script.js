// A2Z Student Result Portal
// Search Function


function searchResult() {


    let admissionNo = document.getElementById("admissionNo").value;



    if(admissionNo.trim() === "") {


        alert("Please Enter Admission Number");


    } 

    else {


        // Future database connection will come here

        window.location.href = "result.html";


    }


}
