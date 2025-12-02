const API_URL = "https://notex-api-631855405905.us-central1.run.app";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("note-form");
  const titleInput = document.getElementById("title");
  const descInput = document.getElementById("description");
  const notesList = document.getElementById("notes-list");

  async function loadNotes() {
    try {
      console.log("Fetching notes from", `${API_URL}/notes`);
      const res = await fetch(`${API_URL}/notes`);
      if (!res.ok) {
        const text = await res.text();
        console.error("Error loading notes:", res.status, text);
        return;
      }
      const notes = await res.json();
      console.log("Notes received:", notes);

      notesList.innerHTML = "";
      notes.forEach((note) => {
        const li = document.createElement("li");
        li.className = "note";
        li.innerHTML = `
          <strong>${note.title}</strong><br/>
          <small>${note.createdAt}</small><br/>
          <p>${note.description}</p>
          <button data-id="${note.id}" class="delete">Delete</button>
        `;
        notesList.appendChild(li);
      });
    } catch (err) {
      console.error("Network error loading notes:", err);
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const description = descInput.value.trim();

    if (!title || !description) {
      alert("Title and description are required");
      return;
    }

    try {
      console.log("Sending POST to", `${API_URL}/notes`);
      const res = await fetch(`${API_URL}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Error saving note:", res.status, text);
        alert("Error saving note, check console");
        return;
      }

      const newNote = await res.json();
      console.log("Note saved:", newNote);

      titleInput.value = "";
      descInput.value = "";

      await loadNotes();
    } catch (err) {
      console.error("Network error saving note:", err);
      alert("Network error, check console");
    }
  });

  notesList.addEventListener("click", async (e) => {
    if (e.target.classList.contains("delete")) {
      const id = e.target.getAttribute("data-id");
      try {
        const res = await fetch(`${API_URL}/notes/${id}`, {
          method: "DELETE",
        });
        if (!res.ok) {
          const text = await res.text();
          console.error("Error deleting note:", res.status, text);
          return;
        }
        await loadNotes();
      } catch (err) {
        console.error("Network error deleting note:", err);
      }
    }
  });

  // Cargar notas cuando la página termina de cargar
  loadNotes();
});
