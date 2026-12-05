document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');
  const menuFechar = document.getElementById('menu-fechar');

  if (!menuToggle || !menu) return;

  // Garante que o backdrop exista no DOM mesmo se não estiver escrito no HTML
  let backdrop = document.getElementById('menu-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'menu-backdrop';
    backdrop.className = 'menu-backdrop';
    document.body.appendChild(backdrop);
  }

  function abrirMenu() {
    menu.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function fecharMenu() {
    menu.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', abrirMenu);
  if (menuFechar) menuFechar.addEventListener('click', fecharMenu);
  backdrop.addEventListener('click', fecharMenu);

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', fecharMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('active')) {
      fecharMenu();
    }
  });
});