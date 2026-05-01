const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect("mongodb://mongo:27017/studentDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
  name: String,
  roll: String,
});

const Student = mongoose.model("Student", studentSchema);

// Render page with data
app.get("/", async (req, res) => {
  const students = await Student.find();

  let list = students.map(s => `<li>${s.name} - ${s.roll}</li>`).join("");

  res.send(`
    <h2>Student Form</h2>
    <form method="POST" action="/submit">
      <input name="name" placeholder="Name" required />
      <input name="roll" placeholder="Roll Number" required />
      <button type="submit">Submit</button>
    </form>

    <h3>Saved Students:</h3>
    <ul>${list}</ul>
  `);
});

// Handle form + redirect back to same page
app.post("/submit", async (req, res) => {
  try {
    const { name, roll } = req.body;

    await Student.create({ name, roll });

    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.send("Error saving data");
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});