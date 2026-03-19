let students = [];

function createStudent() {
    const id = Number(prompt("Nhập ID:"));
    const name = prompt("Nhập tên:");
    const age = Number(prompt("Nhập tuổi:"));
    const gpa = Number(prompt("Nhập GPA:"));
    const status = prompt("Nhập trạng thái (active/inactive):");

    const student = { id, name, age, gpa, status };
    students.push(student);
    alert("Thêm thành công");
}

function readAllStudents() {
    if (students.length === 0) {
        console.log("Danh sách rỗng");
        return;
    }
    students.forEach(s => {
        console.log(`ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}`);
    });
}

function filterScholarship() {
    const result = students.filter(s => s.gpa > 8);
    console.log("Sinh viên học bổng:");
    result.forEach(s => console.log(s));
}

function updateStudent() {
    const id = Number(prompt("Nhập ID cần sửa:"));
    const name = prompt("Tên mới:");
    const gpa = Number(prompt("GPA mới:"));

    const student = students.find(s => s.id === id);
    if (student) {
        student.name = name;
        student.gpa = gpa;
        alert("Cập nhật thành công");
    } else {
        alert("Không tìm thấy ID");
    }
}

function deleteStudent() {
    const id = Number(prompt("Nhập ID cần xóa:"));
    const lengthBefore = students.length;
    students = students.filter(s => s.id !== id);

    if (students.length < lengthBefore) {
        alert("Xóa thành công");
    } else {
        alert("Không tìm thấy ID");
    }
}

function complianceVerify() {
    const hasUnder18 = students.some(s => s.age < 18);
    const allActive = students.every(s => s.status === "active");

    console.log("Có SV < 18:", hasUnder18);
    console.log("Tất cả active:", allActive);
}

function academicStats() {
    if (students.length === 0) {
        console.log("Danh sách rỗng");
        return;
    }
    const avg = students.reduce((sum, s) => sum + s.gpa, 0) / students.length;
    console.log("GPA trung bình:", avg);
}

function dataNormalization() {
    const names = students.map(s => s.name.toUpperCase());
    console.log("Tên IN HOA:");
    console.log(names);
}

while (true) {
    const choice = prompt(
        `1. Create Student
2. Read All Students
3. Filter Scholarship
4. Update Student
5. Delete Student
6. Compliance Verify
7. Academic Stats
8. Data Normalization
0. Thoát`
    );

    switch (choice) {
        case "1":
            createStudent();
            break;
        case "2":
            readAllStudents();
            break;
        case "3":
            filterScholarship();
            break;
        case "4":
            updateStudent();
            break;
        case "5":
            deleteStudent();
            break;
        case "6":
            complianceVerify();
            break;
        case "7":
            academicStats();
            break;
        case "8":
            dataNormalization();
            break;
        case "0":
            alert("Thoát chương trình");
            throw new Error("Exit");
        default:
            alert("Chọn sai");
    }
}