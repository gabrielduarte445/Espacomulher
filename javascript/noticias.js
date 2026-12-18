import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, query, orderBy } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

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

const listaContainer = document.getElementById("noticias-lista");
const modal = document.getElementById("noticia-modal");
const modalOverlay = document.getElementById("noticia-modal-overlay");
const modalFechar = document.getElementById("noticia-modal-fechar");

const modalImagem = document.getElementById("modal-imagem");
const modalTag = document.getElementById("modal-tag");
const modalData = document.getElementById("modal-data");
const modalTitulo = document.getElementById("modal-titulo");
const modalTexto = document.getElementById("modal-texto");

// Guarda as notícias carregadas em memória para abrir no modal
let noticiasCache = {};

async function carregarNoticias() {
  try {
    // Busca os documentos ordenados pelo campo 'ordem' (decrescente: mais novas primeiro)
    const q = query(collection(db, "noticias"), orderBy("ordem", "desc"));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      listaContainer.innerHTML = "<p>Nenhuma notícia publicada no momento.</p>";
      return;
    }

    listaContainer.innerHTML = ""; // Limpa o texto "Carregando..."

    querySnapshot.forEach((doc) => {
      const dados = doc.data();
      noticiasCache[doc.id] = dados;

      const article = document.createElement("article");
      article.className = "noticia-card";

      article.innerHTML = `
        <div class="noticia-imagem">
          <img src="${dados.imagem}" alt="${dados.titulo}">
          <span class="noticia-tag">${dados.categoria || "Acolhimento"}</span>
        </div>
        <div class="noticia-conteudo">
          <span class="noticia-data">${dados.data}</span>
          <h3>${dados.titulo}</h3>
          <p>${dados.resumo}</p>
          <button class="noticia-link" data-id="${doc.id}">Leia mais →</button>
        </div>
      `;

      listaContainer.appendChild(article);
    });

    document.querySelectorAll(".noticia-link").forEach((botao) => {
      botao.addEventListener("click", () => {
        const id = botao.getAttribute("data-id");
        abrirModal(noticiasCache[id]);
      });
    });

  } catch (erro) {
    console.error("Erro ao buscar notícias no Firebase:", erro);
    listaContainer.innerHTML = "<p>Não foi possível carregar as notícias no momento. Tente novamente mais tarde.</p>";
  }
}

function abrirModal(noticia) {
  if (!noticia) return;

  modalImagem.src = noticia.imagem;
  modalImagem.alt = noticia.titulo;
  modalTag.textContent = noticia.categoria || "Acolhimento";
  modalData.textContent = noticia.data;
  modalTitulo.textContent = noticia.titulo;

  // Transforma quebras de linha (\n) do banco em parágrafos <p>
  const paragrafos = (noticia.textoCompleto || noticia.resumo)
    .split("\n")
    .filter(p => p.trim() !== "")
    .map(p => `<p>${p}</p>`)
    .join("");

  modalTexto.innerHTML = paragrafos;
  modal.classList.add("active");
}

function fecharModal() {
  modal.classList.remove("active");
}

// Eventos para fechar o modal
if (modalFechar) modalFechar.addEventListener("click", fecharModal);
if (modalOverlay) modalOverlay.addEventListener("click", fecharModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) fecharModal();
});



carregarNoticias();