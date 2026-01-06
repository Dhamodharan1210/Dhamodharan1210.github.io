if (localStorage.getItem("loggedIn") === "true") {
    window.location.href = "attendance.html";
}

function login() {
    let u = document.getElementById("userid").value;
    let p = document.getElementById("password").value;

    if (u === "admin" && p === "1234") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "attendance.html";
    } else {
        alert("Invalid Login");
    }
}
