# 📔 Diário de Bordo – PWA

Aplicativo Web Progressivo (PWA) desenvolvido para registrar atividades diárias do usuário, funcionando offline, com instalação na tela inicial e persistência de dados no navegador.

---

## 🚀 Visão Geral

O **Diário de Bordo** permite que o usuário registre seu dia a dia de forma simples e rápida, mantendo as informações salvas mesmo sem conexão com a internet.

Com ele é possível:

- Criar novas entradas com **título, data e descrição**  
- Visualizar uma lista com todas as entradas salvas  
- Remover entradas que não são mais necessárias  
- **Instalar o app** na tela inicial (como se fosse um aplicativo nativo)  
- Continuar usando o app mesmo **offline**, graças ao Service Worker e ao cache dos arquivos estáticos

---

## 🧩 Tecnologias Utilizadas

- **HTML5**
- **CSS3**
- **JavaScript (ES6+)**
- **PWA (Progressive Web App)**
  - `manifest.json`
  - `service-worker.js`
  - `beforeinstallprompt`
- **localStorage** para persistência de dados

---

## 📱 Funcionalidades

### 1. CRUD de Entradas

- Formulário para criação de entradas com:
  - **Título**
  - **Data**
  - **Descrição**
- Lista de entradas exibida logo abaixo:
  - Mostra título, data formatada (pt-BR) e o texto da descrição
  - Botão **“Remover”** para excluir uma entrada específica
- As entradas ficam **salvas no localStorage**, mesmo ao fechar o navegador

---

### 2. PWA (Aplicativo Web Progressivo)

- `manifest.json` configurado com:
  - `name`: **Diário de Bordo**
  - `short_name`: **Diário**
  - `start_url`: `./index.html`
  - `display`: `standalone`
  - `theme_color`: `#0f766e`
  - `background_color`: `#020617`
  - Ícones:
    - `icons/icon-192x192.png`
    - `icons/icon-512x512.png`

- `service-worker.js`:
  - Faz o **cache** dos principais arquivos da aplicação (`index.html`, `style.css`, `script.js`, `manifest.json`, ícones)
  - Permite que a aplicação continue funcionando **offline**
  - Implementa estratégia de cache simples: tenta servir do cache e, se não tiver, busca da rede

- Evento `beforeinstallprompt`:
  - Capturado no `script.js`
  - Ao ser disparado, exibe o botão **“Instalar app”**
  - Ao clicar, o navegador mostra o prompt para instalação na tela inicial

---

### 3. Persistência de Dados

- Utiliza o **`localStorage`** através da chave:

  ```js
  const STORAGE_KEY = 'diarioDeBordoEntries';
