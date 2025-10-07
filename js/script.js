// Troca de modelo ao clicar nos produtos
const mv = document.getElementById("mv");
const products = document.querySelectorAll(".product");

products.forEach(item => {
  item.addEventListener("click", () => {
    const src = item.getAttribute("data-src");
    mv.setAttribute("src", src);
  });
});

// Botão de rotação automática
const rotateBtn = document.getElementById("rotate");
let rotating = false;

rotateBtn.addEventListener("click", () => {
  rotating = !rotating;
  mv.setAttribute("auto-rotate", rotating);
  rotateBtn.textContent = rotating ? "Parar rotação" : "Auto-rotacionar";
});

// Ativar RA
document.getElementById("open-ar").addEventListener("click", () => {
  mv.activateAR();
});


