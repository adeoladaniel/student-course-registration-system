let student = {
    name: "",
    registeredCourses: []
};

let courses = ["Mathematics", "Computer Science", "Physics", "Chemistry"];

function registerStudent() {
    let name = document.getElementById("studentName").value;
    if (name === "") {
        alert("Please enter student name");
        return;
    }
    student.name = name;
    displayCourses();
}

function displayCourses() {
    let courseList = document.getElementById("courseList");
    courseList.innerHTML = "";

    courses.forEach(course => {
        let li = document.createElement("li");
        li.textContent = course;
        li.onclick = () => registerCourse(course);
        courseList.appendChild(li);
    });
}

function registerCourse(course) {
    if (!student.registeredCourses.includes(course)) {
        student.registeredCourses.push(course);
        displayRegisteredCourses();
    }
}

function displayRegisteredCourses() {
    let list = document.getElementById("registeredCourses");
    list.innerHTML = "";

    student.registeredCourses.forEach(course => {
        let li = document.createElement("li");
        li.textContent = course;
        list.appendChild(li);
    });
}
