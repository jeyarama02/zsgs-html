
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".marks-table td:nth-child(7)").forEach(cell => {
    if (cell.textContent.trim() === "O") {
      cell.style.color = "green";
      cell.style.fontWeight = "bold";
    }
  });
});
