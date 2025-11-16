const STORAGE_KEY = 'diarioDeBordoEntries';

let entries = [];
let deferredInstallPrompt = null;

const form = document.getElementById('entryForm');
const titleInput = document.getElementById('title');
const dateInput = document.getElementById('date');
const descInput = document.getElementById('description');
const entriesList = document.getElementById('entriesList');
const emptyState = document.getElementById('emptyState');
const installBtn = document.getElementById('installBtn');

function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    entries = raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Erro ao carregar entradas:', err);
    entries = [];
  }
}

function saveEntries() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (err) {
    console.error('Erro ao salvar entradas:', err);
  }
}

function formatDate(isoDate) {
  if (!isoDate) return '';
  try {
    const date = new Date(isoDate + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  } catch {
    return isoDate;
  }
}

function renderEntries() {
  entriesList.innerHTML = '';

  if (!entries.length) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  const sorted = [...entries].sort((a, b) => b.createdAt - a.createdAt);

  for (const entry of sorted) {
    const li = document.createElement('li');
    li.className = 'entry';
    li.dataset.id = entry.id;

    const header = document.createElement('div');
    header.className = 'entry-header';

    const titleEl = document.createElement('div');
    titleEl.className = 'entry-title';
    titleEl.textContent = entry.title;

    const dateEl = document.createElement('div');
    dateEl.className = 'entry-date';
    dateEl.textContent = formatDate(entry.date);

    header.appendChild(titleEl);
    header.appendChild(dateEl);

    const actions = document.createElement('div');
    actions.className = 'entry-actions';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn danger';
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Remover';
    deleteBtn.setAttribute('aria-label', 'Remover entrada');

    actions.appendChild(deleteBtn);

    const descEl = document.createElement('p');
    descEl.className = 'entry-description';
    descEl.textContent = entry.description;

    li.appendChild(header);
    li.appendChild(actions);
    li.appendChild(descEl);

    entriesList.appendChild(li);
  }
}

function addEntry({ title, date, description }) {
  const newEntry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    title: title.trim(),
    date,
    description: description.trim(),
    createdAt: Date.now()
  };

  entries.push(newEntry);
  saveEntries();
  renderEntries();
}

function removeEntry(id) {
  entries = entries.filter(e => e.id !== id);
  saveEntries();
  renderEntries();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const date = dateInput.value;
  const description = descInput.value.trim();

  if (!title || !date || !description) {
    return;
  }

  addEntry({ title, date, description });

  form.reset();

  const today = new Date().toISOString().slice(0, 10);
  dateInput.value = today;
  titleInput.focus();
});

entriesList.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.classList.contains('danger')) {
    const li = button.closest('.entry');
    if (!li) return;

    const id = li.dataset.id;
    if (!id) return;

    const ok = confirm('Tem certeza que deseja remover esta entrada?');
    if (!ok) return;

    removeEntry(id);
  }
});

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installBtn) {
    installBtn.classList.remove('hidden');
  }
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) {
      return;
    }

    deferredInstallPrompt.prompt();

    const choiceResult = await deferredInstallPrompt.userChoice;
    if (choiceResult.outcome === 'accepted') {
      console.log('Usuário aceitou instalar PWA');
    } else {
      console.log('Usuário cancelou instalação');
    }

    deferredInstallPrompt = null;
    installBtn.classList.add('hidden');
  });
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./service-worker.js')
      .then(reg => console.log('Service Worker registrado:', reg.scope))
      .catch(err => console.error('Erro ao registrar Service Worker:', err));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().slice(0, 10);
  dateInput.value = today;

  loadEntries();
  renderEntries();
});
