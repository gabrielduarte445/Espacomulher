document.addEventListener('DOMContentLoaded', () => {
  const noticias = {
    "1": {
      tag: "Acolhimento",
      data: "12 de junho de 2026",
      titulo: "Ação de acolhimento fortalece mulheres da comunidade",
      imagem: "../img/noticia1-acolhimento.jpg",
      texto: `
        <p>Realizamos um encontro voltado ao acolhimento e escuta ativa de mulheres em situação de vulnerabilidade, fortalecendo vínculos e reforçando o apoio coletivo.</p>
        <p>A ação reuniu mulheres da comunidade de São Gabriel para um momento de escuta, troca e fortalecimento mútuo. Contamos com a presença de parceiros institucionais, que reforçaram o compromisso com a proteção e o cuidado das mulheres atendidas pelo Espaço Mulher.</p>
        <p>Encontros como esse são parte fundamental do nosso trabalho: mais do que atendimento pontual, buscamos construir uma rede permanente de apoio, onde cada mulher se sinta ouvida, respeitada e nunca sozinha.</p>
      `
    },
    "2": {
      tag: "Acolhimento",
      data: "12 de junho de 2026",
      titulo: "Campanha solidária apoia mulheres em tratamento de saúde",
      imagem: "../img/noticia2-saude-rosasdosertao.jpg",
      texto: `
        <p>Por meio de mobilização comunitária, conseguimos arrecadar recursos e apoio para mulheres que precisam se deslocar para tratamento médico. A ação contribuiu para garantir mais dignidade e cuidado durante esse processo.</p>
        <p>A campanha faz parte das ações do grupo Rosas do Sertão, formado por mulheres em situação de vulnerabilidade social que enfrentam o câncer e precisam viajar cerca de 500 km até Salvador para tratamento.</p>
        <p>Com o apoio da comunidade, foi possível oferecer suporte financeiro e emocional para que essas mulheres viajem com mais segurança e dignidade, sabendo que não estão sozinhas nessa jornada.</p>
      `
    },
    "3": {
      tag: "Acolhimento",
      data: "12 de junho de 2026",
      titulo: "Oficina promove autonomia e geração de renda",
      imagem: "../img/noticia3-oficina-bordado.jpg",
      texto: `
        <p>Foi realizada uma oficina voltada à capacitação e geração de renda, incentivando o protagonismo feminino e a independência financeira. A atividade também fortaleceu a autoestima e a valorização pessoal das participantes.</p>
        <p>As participantes tiveram a oportunidade de aprender técnicas práticas que podem se transformar em fonte de renda, dentro da proposta de economia solidária que o Espaço Mulher vem desenvolvendo em suas ações.</p>
        <p>Iniciativas como essa reforçam nosso compromisso com a autonomia feminina, mostrando que capacitação e acolhimento caminham juntos na reconstrução da vida dessas mulheres.</p>
      `
    }
  };

  const modal = document.getElementById('noticia-modal');
  const modalOverlay = document.getElementById('noticia-modal-overlay');
  const modalFechar = document.getElementById('noticia-modal-fechar');

  if (!modal) return;

  function abrirNoticiaModal(id) {
    const noticia = noticias[id];
    if (!noticia) return;

    document.getElementById('modal-imagem').src = noticia.imagem;
    document.getElementById('modal-tag').innerText = noticia.tag;
    document.getElementById('modal-data').innerText = noticia.data;
    document.getElementById('modal-titulo').innerText = noticia.titulo;
    document.getElementById('modal-texto').innerHTML = noticia.texto;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function fecharNoticiaModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.noticia-link').forEach(botao => {
    botao.addEventListener('click', () => {
      abrirNoticiaModal(botao.getAttribute('data-noticia'));
    });
  });

  if (modalFechar) modalFechar.addEventListener('click', fecharNoticiaModal);
  if (modalOverlay) modalOverlay.addEventListener('click', fecharNoticiaModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      fecharNoticiaModal();
    }
  });
});