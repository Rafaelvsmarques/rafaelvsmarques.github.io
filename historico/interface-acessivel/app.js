"use strict";
document.getElementById("demo").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("feedback").textContent = "Exemplo validado localmente. Nenhuma informação foi enviada.";
});
