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

async function copyText(text) {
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
    throw new Error('Não foi possível copiar o texto.');
  }
}

if (copyPixButton && copyPixStatus) {
  copyPixButton.addEventListener('click', async () => {
    try {
      await copyText(copyPixButton.dataset.copy);
      copyPixStatus.textContent = 'E-mail copiado!';
    } catch (error) {
      copyPixStatus.textContent = 'Não foi possível copiar. Selecione o e-mail manualmente.';
    }
  });
}

const copyEmpresaButton = document.querySelector('.copy-empresa-button');
const copyEmpresaStatus = document.querySelector('#empresa-copy-status');

if (copyEmpresaButton && copyEmpresaStatus) {
  copyEmpresaButton.addEventListener('click', async () => {
    try {
      await copyText(copyEmpresaButton.dataset.copy);
      copyEmpresaStatus.textContent = 'Link copiado!';
    } catch (error) {
      copyEmpresaStatus.textContent = 'Não foi possível copiar. Selecione o link manualmente.';
    }
  });
}

const empresaButton = document.querySelector('#abrir-empresa-mae');
const empresaDialog = document.querySelector('#empresa-mae-dialog');
const empresaBackdrop = document.querySelector('#empresa-mae-backdrop');
const empresaCloseButton = empresaDialog ? empresaDialog.querySelector('.dialog-close') : null;

function openEmpresaDialog() {
  if (!empresaDialog || empresaDialog.hasAttribute('open')) return;

  if (toggle && menu) {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (typeof empresaDialog.showModal === 'function') {
    try {
      empresaDialog.showModal();
      return;
    } catch (error) {
      // Usa o modo alternativo se o navegador bloquear a janela modal.
    }
  }

  empresaDialog.classList.add('fallback-open');
  empresaDialog.setAttribute('open', '');
  if (empresaBackdrop) empresaBackdrop.hidden = false;
  document.body.classList.add('empresa-fallback-open');
  if (empresaCloseButton) empresaCloseButton.focus();
}

function closeEmpresaDialog() {
  if (!empresaDialog) return;

  if (typeof empresaDialog.close === 'function' && empresaDialog.hasAttribute('open')) {
    try {
      empresaDialog.close();
    } catch (error) {
      empresaDialog.removeAttribute('open');
    }
  } else {
    empresaDialog.removeAttribute('open');
  }

  empresaDialog.classList.remove('fallback-open');
  if (empresaBackdrop) empresaBackdrop.hidden = true;
  document.body.classList.remove('empresa-fallback-open');
  if (empresaButton) empresaButton.focus();
}

if (empresaButton && empresaDialog) {
  empresaButton.addEventListener('click', openEmpresaDialog);
  if (empresaCloseButton) empresaCloseButton.addEventListener('click', closeEmpresaDialog);
  empresaDialog.addEventListener('click', (event) => {
    if (event.target === empresaDialog) {
      closeEmpresaDialog();
    }
  });
  if (empresaBackdrop) empresaBackdrop.addEventListener('click', closeEmpresaDialog);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && empresaDialog.classList.contains('fallback-open')) {
      event.preventDefault();
      closeEmpresaDialog();
    }
  });
}

