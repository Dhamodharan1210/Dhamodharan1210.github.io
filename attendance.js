if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

let list = document.getElementById("list");
list.innerHTML = localStorage.getItem("data") || "";

function markAttendance() {

    let date = new Date().toLocaleDateString();
    let id = labourId.value;
    let name = labourName.value;
    let trade = document.getElementById("trade").value;
    let location = document.getElementById("location").value;
    let status = document.getElementById("status").value;
    let wage = document.getElementById("wage").value;
    let contractor = document.getElementById("contractor").value;

    if (id === "" || name === "") {
        alert("Enter Labour ID & Name");
        return;
    }

    let row = list.insertRow();
    row.innerHTML = `
        <td>${date}</td>
        <td>${id}</td>
        <td>${name}</td>
        <td>${trade}</td>
        <td>${location}</td>
        <td>${status}</td>
        <td>${status === "Absent" ? 0 : wage}</td>
        <td>${contractor}</td>
    `;

    let colors = {
        "Present": "green",
        "On Work": "blue",
        "Work Pending": "orange",
        "Work Completed": "darkgreen",
        "Absent": "red"
    };
    row.cells[5].style.color = colors[status];

    localStorage.setItem("data", list.innerHTML);

    document.querySelectorAll("input").forEach(i => i.value = "");
}

function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

function calculateMonthly() {
    let rows = document.querySelectorAll("#list tr");
    let total = 0;

    rows.forEach(row => {
        let wage = Number(row.cells[6].innerText);
        total += wage;
    });

    document.getElementById("report").innerHTML =
        "💰 Total Monthly Wage: ₹ <b>" + total + "</b>";
}

function contractorSummary() {
    let rows = document.querySelectorAll("#list tr");
    let summary = {};

    rows.forEach(row => {
        let contractor = row.cells[7].innerText;
        let wage = Number(row.cells[6].innerText);

        if (!summary[contractor]) {
            summary[contractor] = 0;
        }
        summary[contractor] += wage;
    });

    let output = "<h3>🧾 Contractor Summary</h3>";
    for (let c in summary) {
        output += `${c} : ₹ ${summary[c]} <br>`;
    }

    document.getElementById("report").innerHTML = output;
}

function exportCSV() {
    let rows = document.querySelectorAll("table tr");
    let csv = [];

    rows.forEach(row => {
        let cols = row.querySelectorAll("td, th");
        let data = [];
        cols.forEach(col => data.push(col.innerText));
        csv.push(data.join(","));
    });

    let blob = new Blob([csv.join("\n")], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "construction_attendance.csv";
    a.click();
}

