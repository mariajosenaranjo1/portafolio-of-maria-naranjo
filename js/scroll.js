//Botones de scroll

// Botón para subir
document.getElementById("btnUp").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Botón para bajar
document.getElementById("btnDown").addEventListener("click", () => {
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});
