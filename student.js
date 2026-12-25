const student = {
    id: 1,
    name: "Abdulsalam Abdullahi",
    department: "Human Anatomy",
    level: 300
};

function displayStudent() {
    console.log("Student Information");
    console.log("Name:", student.name);
    console.log("Department:", student.department);
    console.log("Level:", student.level);
}

module.exports = { student, displayStudent };