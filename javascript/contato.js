document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('meuFormulario');
  const mensagemSucesso = document.getElementById('mensagemSucesso');
  const btnEnviarOutra = document.getElementById('btnEnviarOutra');
  const btnEnviar = document.getElementById('btnEnviar');

  const EMAIL_DESTINO = "espacomulhersaogabriel@gmail.com";

  if (!formulario) return;

  formulario.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (btnEnviar) {
      btnEnviar.disabled = true;
      btnEnviar.innerText = "Enviando...";
    }

    try {
      const formData = new FormData(formulario);
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL_DESTINO}`, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        formulario.style.display = 'none';
        if (mensagemSucesso) mensagemSucesso.style.display = 'block';
        formulario.reset();
      } else {
        alert(`Atenção: Verifique a caixa de entrada do e-mail ${EMAIL_DESTINO} para ativar o formulário no FormSubmit.`);
      }
    } catch (error) {
      console.error("Erro no Fetch:", error);
      alert("Erro ao tentar conectar com o serviço de envio.");
    } finally {
      if (btnEnviar) {
        btnEnviar.disabled = false;
        btnEnviar.innerText = "Enviar mensagem";
      }
    }
  });

  if (btnEnviarOutra) {
    btnEnviarOutra.addEventListener('click', () => {
      if (mensagemSucesso) mensagemSucesso.style.display = 'none';
      formulario.style.display = 'block';
    });
  }
});