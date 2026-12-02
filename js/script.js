// =====================================
// A2Z Student Result Portal
// Search Controller
// =====================================

function searchResult() {

    let admissionNo = document
        .getElementById("admissionNo")
        .value
        .trim();

    let message = document.getElementById("message");

    if (admissionNo === "") {

        message.innerHTML =
            "Please Enter Admission Number";

        return;

    }

    // Convert to uppercase
    admissionNo = admissionNo.toUpperCase();

    // Save Admission Number
    localStorage.setItem("admissionNo", admissionNo);

    // Clear previously selected semester
    localStorage.removeItem("selectedSemester");

    // Loading message
    message.innerHTML = "Searching Result...";

    // Open Result Page
    setTimeout(function () {

        window.location.href = "result.html";

    }, 500);

}

// =====================================
// Grade Calculation
// =====================================

function calculateGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B+";
    if (mark >= 60) return "B";
    if (mark >= 50) return "C";

    return "F";
}
