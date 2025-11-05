
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect("mongodb+srv://j4n4n1345_db_user:IQZkAjdM8VAcXrC1@notesapp.ekm3gui.mongodb.net/?appName=notesApp")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


const noteSchema = new mongoose.Schema({
  title: String,
  content: String,
  date: { type: Date, default: Date.now }
});


const Note = mongoose.model("Note", noteSchema);


app.post("/add", async (req, res) => {
  const { title, content } = req.body;
  const note = new Note({ title, content });
  await note.save();
  res.send("✅ Note added successfully");
});


app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

app.delete("/delete/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.send("🗑️ Note deleted");
});


app.put("/update/:id", async (req, res) => {
  const { title, content } = req.body;
  await Note.findByIdAndUpdate(req.params.id, { title, content });
  res.send("✏️ Note updated");
});


app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));