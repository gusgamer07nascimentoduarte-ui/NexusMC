const pages = ['home', 'versions', 'mods', 'settings'];
const labels = { home: 'INÍCIO', versions: 'INSTALAÇÕES', mods: 'MODS', settings: 'CONFIGURAÇÕES' };
const toast = document.getElementById('toast');
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
}
function showPage(name) {
  pages.forEach(page => document.getElementById(`page-${page}`).classList.toggle('active', page === name));
  document.querySelectorAll('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.page === name));
  document.getElementById('crumbPage').textContent = labels[name];
}
document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => showPage(button.dataset.page)));
const versions = ['1.8.9','1.12.2','1.16.5','1.19.4','1.20.1','1.20.4','1.21.1','1.21.4'];
const list = document.getElementById('versionList');
versions.forEach(version => {
  const item = document.createElement('article');
  item.className = 'version-item';
  const description = version === '1.8.9' ? 'Clássica · PvP' : 'Minecraft Java Edition';
  item.innerHTML = `<div><strong>Minecraft ${version}</strong><small>${description}</small></div><button type="button" data-version="${version}">Selecionar</button>`;
  list.appendChild(item);
});
list.addEventListener('click', event => {
  const button = event.target.closest('button[data-version]');
  if (!button) return;
  document.getElementById('homeVersion').value = button.dataset.version;
  notify(`Versão ${button.dataset.version} selecionada. A instalação será implementada na próxima etapa.`);
});
document.getElementById('playButton').addEventListener('click', () => {
  const version = document.getElementById('homeVersion').value;
  notify(`A interface está pronta, mas o motor de instalação/inicialização do Minecraft ainda não foi integrado (versão ${version}).`);
});
document.getElementById('ramSlider').addEventListener('input', event => {
  document.getElementById('ramValue').textContent = `${event.target.value} GB`;
});
document.querySelectorAll('[data-auth]').forEach(button => button.addEventListener('click', () => {
  notify(`Login ${button.dataset.auth}: integração ainda não configurada. Não digite sua senha nesta versão.`);
}));
