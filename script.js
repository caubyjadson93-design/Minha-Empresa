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

function openEmpresaDialog() {
  if (toggle && menu) {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  if (typeof empresaDialog.showModal === 'function') {
    empresaDialog.showModal();
  } else {
    empresaDialog.setAttribute('open', '');
  }
}

function closeEmpresaDialog() {
  if (typeof empresaDialog.close === 'function') {
    empresaDialog.close();
  } else {
    empresaDialog.removeAttribute('open');
  }
}

if (empresaButton && empresaDialog) {
  empresaButton.addEventListener('click', openEmpresaDialog);
  empresaDialog.querySelector('.dialog-close').addEventListener('click', closeEmpresaDialog);
  empresaDialog.addEventListener('click', (event) => {
    if (event.target === empresaDialog) {
      closeEmpresaDialog();
    }
  });
}

