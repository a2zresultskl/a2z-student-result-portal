
// ==============================================
// A2Z STUDENT RESULT PORTAL
// FULL UPDATED FINAL RESULT JS
// ==============================================

const sheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vR5iZpIE8sXGXmA_CZMGLuzkkRPRVmvuZ4PVGzbc8Nqu2G4tFc3BkmuBIXw0WSt8KBdfKYkNO1_p0nm/pub?output=csv";

let admissionNo = localStorage.getItem("admissionNo") || "";
let allResults = [];
let currentSemester = "SEM 1";


// ==============================================
// CSV PARSER
// ==============================================

function parseCSV(text) {

    let rows = [];
    let row = [];
    let value = "";
    let insideQuotes = false;

    for (let i = 0; i < text.length; i++) {

        let char = text[i];
        let next = text[i + 1];

        if (char === '"' && insideQuotes && next === '"') {
            value += '"';
            i++;
        }

        else if (char === '"') {
            insideQuotes = !insideQuotes;
        }

        else if (char === ',' && !insideQuotes) {
            row.push(value);
            value = "";
        }

        else if ((char === '\n' || char === '\r') && !insideQuotes) {

            if (char === '\r' && next === '\n') i++;

            row.push(value);

            if (row.some(cell => cell.trim() !== "")) {
                rows.push(row);
            }

            row = [];
            value = "";
        }

        else {
            value += char;
        }
    }

    if (value !== "" || row.length > 0) {
        row.push(value);
        rows.push(row);
    }

    return rows;
}


// ==============================================
// LOAD STUDENT RESULTS
// ==============================================

if (!admissionNo.trim()) {

    document.getElementById("studentDetails").innerHTML =
        "Admission number not found. Please login again.";

}
else {

    fetch(sheetURL)

    .then(response => {

        if (!response.ok) {
            throw new Error("Unable to load Google Sheet");
        }

        return response.text();

    })

    .then(data => {

        let rows = parseCSV(data);

        allResults = [];

        rows.forEach((col, index) => {

            // Skip header
            if (index === 0) return;

            if (
                col[1] &&
                col[1].trim() === admissionNo.trim()
            ) {

                allResults.push({

                    slno: col[0] || "",
                    admission: col[1] || "",
                    name: col[2] || "",
                    course: col[3] || "",
                    batch: col[4] || "",
                    semester: col[5] || "",
                    subject: col[6] || "",
                    maxMark: Number(col[7]) || 0,
                    mark: Number(col[8]) || 0

                });

            }

        });

        showStudentDetails();
        filterSemester();

    })

    .catch(error => {

        console.error(error);

        document.getElementById("studentDetails").innerHTML =
            "Error loading result. Please try again later.";

    });

}


// ==============================================
// STUDENT DETAILS
// ==============================================

function showStudentDetails() {

    let details = document.getElementById("studentDetails");

    if (allResults.length === 0) {

        details.innerHTML = "No Result Found";
        document.getElementById("resultTable").innerHTML = "";
        document.getElementById("summary").innerHTML = "";

        return;

    }

    let student = allResults[0];

    details.innerHTML = `

        <p><b>Name:</b> ${student.name}</p>

        <p><b>Admission No:</b> ${student.admission}</p>

        <p><b>Course:</b> ${student.course}</p>

        <p><b>Batch:</b> ${student.batch}</p>

    `;

}


// ==============================================
// SEMESTER FILTER
// ==============================================

function filterSemester() {

    let select = document.getElementById("semesterSelect");

    if (!select) return;

    currentSemester = select.value;

    let semesterData = allResults.filter(item => {

        return normalizeSemester(item.semester) ===
               normalizeSemester(currentSemester);

    });

    displayResult(semesterData);

}


// ==============================================
// NORMALIZE SEMESTER
// ==============================================

function normalizeSemester(value) {

    return String(value || "")
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "");

}


// ==============================================
// DISPLAY RESULT
// ==============================================

function displayResult(data) {

    let table = document.getElementById("resultTable");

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

    data.forEach(item => {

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

    let percentage = maxTotal > 0
        ? ((total / maxTotal) * 100).toFixed(2)
        : "0.00";

    let overallGrade = calculateGrade(Number(percentage));

    let status = Number(percentage) >= 50
        ? "PASSED"
        : "FAILED";

    document.getElementById("summary").innerHTML = `

        <h3>${currentSemester} Result</h3>

        <p><b>Overall Mark:</b> ${total} / ${maxTotal}</p>

        <p><b>Percentage:</b> ${percentage}%</p>

        <p><b>Overall Grade:</b> ${overallGrade}</p>

        <p><b>Status:</b> ${status}</p>

    `;

}


// ==============================================
// GRADE CALCULATION
// ==============================================

function calculateGrade(mark) {

    mark = Number(mark) || 0;

    if (mark >= 90)
        return "A+";

    else if (mark >= 80)
        return "A";

    else if (mark >= 70)
        return "B+";

    else if (mark >= 60)
        return "B";

    else if (mark >= 50)
        return "C";

    else
        return "F";

}


// ==============================================
// PDF DOWNLOAD
// ==============================================

function downloadPDF() {

    if (allResults.length === 0) {

        alert("No result available to download.");
        return;

    }

    if (!window.jspdf || !window.jspdf.jsPDF) {

        alert("PDF library not loaded.");
        return;

    }

    let { jsPDF } = window.jspdf;

    let doc = new jsPDF();

    let student = allResults[0];


    // ------------------------------------------
    // HEADER
    // ------------------------------------------

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);

    doc.text(
        "A2Z TECHNICAL INSTITUTE",
        105,
        15,
        { align: "center" }
    );

    doc.setFontSize(12);

    doc.text(
        "Professional Diploma in Automobile Engineering",
        105,
        23,
        { align: "center" }
    );

    doc.setFontSize(14);

    doc.text(
        currentSemester + " RESULT",
        105,
        33,
        { align: "center" }
    );


    // ------------------------------------------
    // STUDENT DETAILS
    // ------------------------------------------

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    doc.text("Name : " + student.name, 14, 45);

    doc.text("Admission No : " + student.admission, 14, 53);

    doc.text("Course : " + student.course, 14, 61);

    doc.text("Batch : " + student.batch, 14, 69);


    // ------------------------------------------
    // SEMESTER DATA
    // ------------------------------------------

    let semesterData = allResults.filter(item => {

        return normalizeSemester(item.semester) ===
               normalizeSemester(currentSemester);

    });


    let tableData = [];

    let total = 0;
    let maxTotal = 0;


    semesterData.forEach(item => {

        total += item.mark;
        maxTotal += item.maxMark;

        tableData.push([

            item.subject,
            item.maxMark,
            item.mark,
            calculateGrade(item.mark)

        ]);

    });


    // ------------------------------------------
    // SUBJECT MARKS TABLE
    // ------------------------------------------

    if (typeof doc.autoTable !== "function") {

        alert("PDF table plugin is not loaded.");
        return;

    }

    doc.autoTable({

        startY: 78,

        head: [[
            "Subject",
            "Maximum Mark",
            "Obtained Mark",
            "Grade"
        ]],

        body: tableData,

        theme: "grid",

        styles: {
            fontSize: 10,
            cellPadding: 4,
            halign: "center"
        },

        headStyles: {
            fontStyle: "bold",
            halign: "center"
        },

        columnStyles: {
            0: { halign: "left" }
        }

    });


    // ------------------------------------------
    // OVERALL RESULT CALCULATION
    // ------------------------------------------

    let percentage = maxTotal > 0
        ? ((total / maxTotal) * 100).toFixed(2)
        : "0.00";

    let overallGrade = calculateGrade(Number(percentage));

    let status = Number(percentage) >= 50
        ? "PASSED"
        : "FAILED";


    // ------------------------------------------
    // RESULT SUMMARY IN PDF
    // ------------------------------------------

    let y = doc.lastAutoTable.finalY + 15;

    if (y > 240) {

        doc.addPage();
        y = 25;

    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);

    doc.text("OVERALL RESULT", 14, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    doc.text(
        "Overall Mark : " + total + " / " + maxTotal,
        14,
        y + 10
    );

    doc.text(
        "Percentage : " + percentage + "%",
        14,
        y + 20
    );

    doc.text(
        "Overall Grade : " + overallGrade,
        14,
        y + 30
    );

    doc.text(
        "Status : " + status,
        14,
        y + 40
    );


    // ------------------------------------------
    // FOOTER
    // ------------------------------------------

    doc.setFontSize(9);

    doc.text(
        "A2Z Technical Institute - Official Result",
        105,
        285,
        { align: "center" }
    );


    // ------------------------------------------
    // DOWNLOAD PDF
    // ------------------------------------------

    let safeName = student.name.replace(/[^a-zA-Z0-9]/g, "_");

    doc.save(
        safeName + "_" + currentSemester.replace(/\s/g, "_") + "_Result.pdf"
    );

}
