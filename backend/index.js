const express = require("express");
const cors = require("cors");
const { Firestore } = require("@google-cloud/firestore");

const app = express();
const db = new Firestore({ databaseId: "proyecto556" }); 
const notesCol = db.collection("notes");

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("NoteX API is running");
});

// GET /notes - listar notas
app.get("/notes", async (req, res) => {
  try {
    const snapshot = await notesCol.orderBy("createdAt", "desc").get();
    const notes = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    res.json(notes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error listing notes" });
  }
});

// POST /notes - crear nota
app.post("/notes", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ error: "title and description are required" });
    }

    const now = new Date().toISOString();
    const docRef = await notesCol.add({
      title,
      description,
      createdAt: now,
    });

    const doc = await docRef.get();
    res.status(201).json({ id: docRef.id, ...doc.data() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creating note" });
  }
});

// PUT /notes/:id - actualizar nota
app.put("/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    await notesCol.doc(id).update({ title, description });
    const updated = await notesCol.doc(id).get();
    res.json({ id, ...updated.data() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error updating note" });
  }
});

// DELETE /notes/:id - borrar nota
app.delete("/notes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await notesCol.doc(id).delete();
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error deleting the note" });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`NoteX API listening on port ${PORT}`);
});

