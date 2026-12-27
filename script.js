const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();

const copyPixButton = document.querySelector('.copy-pix-button');
const copyPixStatus = document.querySelector('#pix-copy-status');

async function copyPixKey(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (error) {
      // Tenta o método alternativo se o navegador bloquear a área de transferência.
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  if (!copied) {
    throw new Error('Não foi possível copiar o e-mail.');
  }
}

if (copyPixButton && copyPixStatus) {
  copyPixButton.addEventListener('click', async () => {
    try {
      await copyPixKey(copyPixButton.dataset.copy);
      copyPixStatus.textContent = 'E-mail copiado!';
    } catch (error) {
      copyPixStatus.textContent = 'Não foi possível copiar. Selecione o e-mail manualmente.';
    }
  });
}

