import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAEz2OYirUQoUuoXuv_epXLeD6sW8YR1IA",
  authDomain: "espacomulher-bb793.firebaseapp.com",
  projectId: "espacomulher-bb793",
  storageBucket: "espacomulher-bb793.firebasestorage.app",
  messagingSenderId: "846170877390",
  appId: "1:846170877390:web:fa5918d933220c0497cf9f",
  measurementId: "G-YTRS76W3G5"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function iniciarCarrossel() {
  const carrossel = document.getElementById("hero-carrossel");
  const slidesContainer = document.getElementById("carrossel-slides");
  const btnPrev = document.getElementById("carrossel-prev");
  const btnNext = document.getElementById("carrossel-next");
  const dotsContainer = document.getElementById("carrossel-dots");

  if (!carrossel || !slidesContainer) return;

  try {
    const q = query(collection(db, "banners"), orderBy("ordem", "asc"));
    const snapshot = await getDocs(q);

    // Filtra apenas banners marcados como ativo !== false e que tenham imagem/título
    const banners = [];
    snapshot.forEach((doc) => {
      const dados = doc.data();
      if (dados.ativo !== false && dados.imagem && dados.titulo) {
        banners.push(dados);
      }
    });

   
    if (banners.length === 0) return;

    // Monta os slides dinamicamente
    slidesContainer.innerHTML = banners.map((b, index) => `
      <div class="carrossel-slide ${index === 0 ? "active" : ""}" style="background-image: url('${b.imagem}');">
        <div class="banner-overlay">
          <div class="container banner-content">
            ${b.badge ? `<span class="banner-badge">${b.badge}</span>` : ""}
            <h1>${b.titulo}</h1>
            ${b.subtitulo ? `<p>${b.subtitulo}</p>` : ""}
            <div class="banner-acoes">
              ${b.textoBotao && b.linkBotao ? `<a href="${b.linkBotao}" class="btn-hero-primario">${b.textoBotao}</a>` : ""}
              ${b.textoBotao2 && b.linkBotao2 ? `<a href="${b.linkBotao2}" class="btn-hero-secundario">${b.textoBotao2}</a>` : ""}
            </div>
          </div>
        </div>
      </div>
    `).join("");

    if (banners.length === 1) return;

    const slides = slidesContainer.querySelectorAll(".carrossel-slide");
    let indiceAtual = 0;
    let intervalo;
    dotsContainer.innerHTML = banners.map((_, i) => `
      <button type="button" class="carrossel-dot ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="Ir para o slide ${i + 1}"></button>
    `).join("");

    const dots = dotsContainer.querySelectorAll(".carrossel-dot");

    btnPrev.hidden = false;
    btnNext.hidden = false;
    dotsContainer.hidden = false;

    function mostrarSlide(novoIndice) {
      slides[indiceAtual].classList.remove("active");
      dots[indiceAtual].classList.remove("active");

      indiceAtual = (novoIndice + slides.length) % slides.length;

      slides[indiceAtual].classList.add("active");
      dots[indiceAtual].classList.add("active");
    }

    function proximoSlide() {
      mostrarSlide(indiceAtual + 1);
    }

    function anteriorSlide() {
      mostrarSlide(indiceAtual - 1);
    }

    function iniciarAutoplay() {
      pararAutoplay();
      intervalo = setInterval(proximoSlide, 6000);
    }

    function pararAutoplay() {
      if (intervalo) clearInterval(intervalo);
    }

    btnNext.addEventListener("click", () => {
      proximoSlide();
      iniciarAutoplay();
    });

    btnPrev.addEventListener("click", () => {
      anteriorSlide();
      iniciarAutoplay();
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        mostrarSlide(Number(dot.getAttribute("data-index")));
        iniciarAutoplay();
      });
    });

    // Pausa a troca automática quando o mouse estiver sobre o banner
    carrossel.addEventListener("mouseenter", pararAutoplay);
    carrossel.addEventListener("mouseleave", iniciarAutoplay);

    iniciarAutoplay();
  } catch (erro) {
    console.error("Erro ao carregar banners do Firebase (mantendo padrão):", erro);
  }
}

function iniciarContadores() {
  const contadores = document.querySelectorAll('.numero-contador');
  if (contadores.length === 0) return;

  function animarContador(elemento) {
    const alvo = parseInt(elemento.getAttribute('data-alvo'), 10);
    const duracao = 2500;
    const inicio = performance.now();

    function passo(agora) {
      const decorrido = agora - inicio;
      const progresso = Math.min(decorrido / duracao, 1);

      const progressoSuave = progresso < 0.5
        ? 2 * progresso * progresso
        : 1 - Math.pow(-2 * progresso + 2, 2) / 2;

      const valorAtual = Math.floor(progressoSuave * alvo);
      elemento.innerText = `+${valorAtual}`;

      if (progresso < 1) {
        requestAnimationFrame(passo);
      } else {
        elemento.innerText = `+${alvo}`;
      }
    }

    requestAnimationFrame(passo);
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        animarContador(entrada.target);
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.5 });

  contadores.forEach(contador => observador.observe(contador));
}

// Como o script é type="module", o DOM já está pronto ao executar
iniciarCarrossel();
iniciarContadores();