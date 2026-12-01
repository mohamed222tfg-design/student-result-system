class Student {
    #grades;
    #attendance;

    constructor(id, name, grades, attendance) {
        this.id = id;
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }
    get grades() {
        return this.#grades;
    }

    set grades(value) {

        if (
            value.length !== 3 ||
            value.some(grade =>
                grade === "" ||
                Number.isNaN(Number(grade)) ||
                Number(grade) < 0 ||
                Number(grade) > 100
            )
        ) {
            throw new Error("يجب إدخال درجات صحيحة من 0 إلى 100");
        }

        this.#grades = value.map(grade => Number(grade));
    }
    get attendance() {
        return this.#attendance;
    }

    set attendance(value) {

        if (
            value === "" ||
            Number.isNaN(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }

        this.#attendance = Number(value);
    }
    calculateAverage() {

        let total = this.#grades.reduce(
            (sum, grade) => sum + grade,
            0
        );

        return total / this.#grades.length;
    }
}
let studentsList = [];
let studentName = document.getElementById("studentName");

let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");

let attendance = document.getElementById("attendance");

let addStudentBtn = document.getElementById("addStudentBtn");
let mercyBtn = document.getElementById("mercyBtn");

let errorBox = document.getElementById("errorBox");
let studentsListBox = document.getElementById("studentsList");
let mercyReport = document.getElementById("mercyReport");

addStudentBtn.onclick = function () {

    try {

        let name = studentName.value.trim();

        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        let grades = [
            grade1.value,
            grade2.value,
            grade3.value
        ];

        let studentAttendance = attendance.value;
        let student = new Student(
            studentsList.length + 1,
            name,
            grades,
            studentAttendance
        );
        studentsList.push(student);

        errorBox.style.display = "none";
        errorBox.innerText = "";

        if (studentsList.length === 1) {
            studentsListBox.innerHTML = "";
        }

        studentsListBox.innerHTML += `
            <div class="student-item">
                ${student.name}
            </div>
        `;

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    }

    catch (error) {

        errorBox.style.display = "block";
        errorBox.innerText = error.message;

    }

};

mercyBtn.onclick = function () {
    let strugglingStudents = studentsList.filter(student =>
        student.calculateAverage() >= 40 &&
        student.calculateAverage() <= 49
    );

    let studentsAfterMercy = strugglingStudents.map(student => {

        return {
            name: student.name,
            average: student.calculateAverage() + 5
        };

    });

    let total = studentsAfterMercy.reduce(
        (sum, student) => sum + student.average,
        0
    );

    let generalAverage = 0;

    if (studentsAfterMercy.length > 0) {

        generalAverage = total / studentsAfterMercy.length;

    }

    if (studentsAfterMercy.length === 0) {

        mercyReport.innerHTML = `
            <div class="alert alert-warning">
                لا يوجد طلاب تنطبق عليهم شروط لجنة الرأفة.
            </div>
        `;

    } else {

        mercyReport.innerHTML = `

            <div class="alert alert-success">

                <h4>تقرير لجنة الرأفة</h4>

                <p>
                    عدد الطلاب:
                    ${studentsAfterMercy.length}
                </p>

                <h5>أسماء الطلاب ومتوسطاتهم بعد الرأفة:</h5>

                <ul>
                    ${studentsAfterMercy.map(student => `
                        <li>
                            ${student.name}
                            - المتوسط بعد الرأفة:
                            ${student.average.toFixed(2)}
                        </li>
                    `).join("")}
                </ul>

                <h5>
                    المتوسط العام بعد الرأفة:
                    ${generalAverage.toFixed(2)}
                </h5>

            </div>

        `;

    }

};