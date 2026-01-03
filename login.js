const teacher = {
  username: "teacher",
  password: "teacher123",
};

const students = {
  1: ["rahul", "priya", "amit", "sneha"],
  2: ["arjun", "neha", "sita"],
  3: ["varun", "pooja"],
  4: ["deepak"],
  5: ["rohan"],
  6: ["ajay"],
  7: ["ananya"],
  8: ["nikhil"],
  9: ["aditya"],
  10: ["harsha"],
};

document.getElementById("role").onchange = function () {
  classSelect.style.display = this.value === "student" ? "block" : "none";
};

function login() {
  const role = document.getElementById("role").value;
  const user = username.value.trim();
  const pass = password.value.trim();
  const cls = classSelect.value;

  if (!role || !user || !pass) {
    error.innerText = "All fields required";
    return;
  }

  if (role === "teacher") {
    if (user === teacher.username && pass === teacher.password) {
      localStorage.role = "teacher";
      location = "dashboard.html";
    } else {
      error.innerText = "Invalid teacher credentials";
    }
  }

  if (role === "student") {
    if (!cls) {
      error.innerText = "Select class";
      return;
    }

    if (students[cls].includes(user)) {
      localStorage.role = "student";
      localStorage.student = user;
      localStorage.class = cls;
      location = "dashboard.html";
    } else {
      error.innerText = "Student not found in class";
    }
  }
}
