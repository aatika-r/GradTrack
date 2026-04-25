/*
Source:
localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
*/

const notesInput = document.getElementById("notes-input");
const saveNotesBtn = document.getElementById("save-notes-btn");
const clearNotesBtn = document.getElementById("clear-notes-btn");
const notesStatus = document.getElementById("notes-status");

notesInput.value = localStorage.getItem("gradtrackNotes") || "";

saveNotesBtn.addEventListener("click", () => {
  localStorage.setItem("gradtrackNotes", notesInput.value);
  notesStatus.textContent = "Notes saved.";
});

clearNotesBtn.addEventListener("click", () => {
  notesInput.value = "";
  localStorage.removeItem("gradtrackNotes");
  notesStatus.textContent = "Notes cleared.";
});