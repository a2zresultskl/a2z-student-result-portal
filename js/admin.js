// ==============================================
// A2Z ADMIN LOGIN SYSTEM
// ==============================================


// Admin Credentials
// (Temporary - later Firebase vechu secure aakkam)

const adminEmail = "admin@a2z.com";

const adminPassword = "A2Z@2026";





function adminLogin(){


let email = document
.getElementById("adminEmail")
.value
.trim();



let password = document
.getElementById("adminPassword")
.value
.trim();



let message = document
.getElementById("adminMessage");





if(email=="" || password==""){


message.innerHTML =
"Please enter email and password";


return;


}





if(email === adminEmail && password === adminPassword){



// Save Login Session

sessionStorage.setItem(
"adminLogin",
"true"
);




// Open Admin Dashboard

window.location.href =
"admin-panel.html";



}

else{


message.innerHTML =
"Invalid Email or Password";


}



}
