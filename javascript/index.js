document.addEventListener('DOMContentLoaded', () => {
  const contadores = document.querySelectorAll('.numero-contador');
  if (contadores.length === 0) return;

  function animarContador(elemento) {
    const alvo = parseInt(elemento.getAttribute('data-alvo'), 10);
    const duracao = 2500;
    const inicio = performance.now();

    function passo(agora) {
      const decorrido = agora - inicio;
      const progresso = Math.min(decorrido / duracao, 1);

      // Ease-in-out quadrático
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
});