const body = document.body;

    function dark() {
    
        body.classList.toggle("dark-mode")
    }  

const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
  document.body.style.transition = "background-color 0.8s, color 0.8s";
});

const elements = document.querySelectorAll("h1, h3, img, .ajustes, .ajustes2");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const botoes = document.querySelectorAll("button");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    botao.style.transform = "scale(0.9)";
    setTimeout(() => {
      botao.style.transform = "scale(1)";
    }, 150);
  });
});

function criarParticula() {
  const spark = document.createElement("span");
  spark.classList.add("spark");

  spark.style.left = `${Math.random() * window.innerWidth}px`;
  spark.style.top = `-10px`;

  const size = Math.random() * 4 + 2;
  spark.style.width = `${size}px`;
  spark.style.height = `${size}px`;
  const cores = ["white", "#ffb6c1", "#f8e9a1", "#c0ffee"];
  spark.style.background = cores[Math.floor(Math.random() * cores.length)];

  document.body.appendChild(spark);
  const destinoY = window.innerHeight + 20;
  const destinoX = parseFloat(spark.style.left) + (Math.random() * 100 - 50);

  spark.animate(
    [
      { transform: "translate(0, 0)", opacity: 1 },
      { transform: `translate(${destinoX - parseFloat(spark.style.left)}px, ${destinoY}px)`, opacity: 0 }
    ],
    { duration: 4000 + Math.random() * 2000, easing: "linear", fill: "forwards" }
  );
  setTimeout(() => spark.remove(), 6000);
}
setInterval(criarParticula, 180);

document.getElementById("nome").addEventListener("input", function () {
  this.value = this.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");
});

document.getElementById("email").addEventListener("input", function () {
  this.value = this.value.replace(/[^a-zA-Z0-9@._-]/g, "");
});

document.getElementById("telefone").addEventListener("input", function () {
  let valor = this.value.replace(/\D/g, ""); 

  if (valor.length > 11) valor = valor.slice(0, 11);
  if (valor.length > 10) {
    valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
  } else if (valor.length > 5) {
    valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
  } else if (valor.length > 2) {
    valor = valor.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
  } else {
    valor = valor.replace(/^(\d*)/, "($1");
  }

  this.value = valor;
});

document.querySelector(".contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !telefone || !mensagem) {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailValido.test(email)) {
    alert("Por favor, insira um e-mail válido!");
    return;
  }
  alert("Mensagem enviada com sucesso! ✉️");
  this.reset();
});

