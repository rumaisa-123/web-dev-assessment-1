const students = [
    {
        name:"Ali", department:"Information Technology", Semester:"4", Status:"Active"
    },
    {
        name:"Rumaisa", department:"Computer Science", Semester:"5", Status:"Summer break"
    },
    {
        name:"Mohsin", department:"Accounting and Finance", Semester:"8", Status:"Upcoming"
    }
];
const container = document.getElementById("student-container");
students.forEach(function(student, index) {
    const card = document.createElement("div");
    card.className="card" + (index + 1);
    card.innerHTML = `
    <h2>${student.name}</h2>
    <p>${student.department}</p>
    <p>Semester ${student.Semester}</p>
    <P>Status ${student.Status}</P>`;
     container.appendChild(card);

});