const express = require("express");
const app = express();

const students = [
  {
    studentName: "dhruva",
    University: "SUxCG 714",
    UniversityUID: "108568"
  },
  {
    studentName: "vishwa",
    University: "SUxCG 702",
    UniversityUID: "108716",
  },
  {
    studentName: "dharmi",
    University: "SUxCG 702",
    UniversityUID: "108500"
  },
  {
    studentName: "vishwa",
    University: "SUxCG 702",
    UniversityUID: "108587"
  },
];

app.get("/cg", (req, res) => {
  res.send("There are CG students data.");
});

app.get("/cg/students", (req, res) => {
  res.status(200).json(students);
});

// app.get("/cg/students/:id", (req, res) => {
//   const studentsID = Number(req.params.id); 
//   const student = students.find(u => u.UniversityUID === studentsID);

//   if (!student) {
//     return res.status(404).json({ message: "User not found" });
//   }

//   res.status(200).json(student); 
// });

app.get("/cg/students/:name", (req, res) => {
  const studentname = req.params.name; 
  const user = students.find(u => u.studentName.toLowerCase().includes(studentname.toLowerCase()));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user); 
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
