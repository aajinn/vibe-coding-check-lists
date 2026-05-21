const UI = {
  renderProjectBar(selectorId, projects, activeId) {
    const selector = document.getElementById(selectorId);
    if (!selector) return;

    selector.innerHTML = projects.map(p =>
      `<option value="${p.id}" ${p.id === activeId ? 'selected' : ''}>
        ${p.name} (${(TEMPLATES[p.template] || {}).name || p.template})
      </option>`
    ).join('');
  },

  showNewProjectModal(onCreate) {
    const modal = document.getElementById('new-project-modal');
    const nameInput = document.getElementById('project-name-input');
    const templateSelector = document.getElementById('template-selector');
    const createBtn = document.getElementById('modal-create-btn');
    const cancelBtn = document.getElementById('modal-cancel-btn');

    if (!modal || !nameInput || !templateSelector || !createBtn) return;

    nameInput.value = '';
    templateSelector.innerHTML = Object.entries(TEMPLATES).map(([key, t]) =>
      `<option value="${key}" ${key === DEFAULT_TEMPLATE ? 'selected' : ''}>${t.name}</option>`
    ).join('');

    modal.classList.remove('hidden');
    nameInput.focus();

    function validate() { createBtn.disabled = !nameInput.value.trim(); }
    nameInput.oninput = validate;
    validate();

    function cleanup() {
      modal.classList.add('hidden');
      nameInput.oninput = null;
      createBtn.onclick = null;
      cancelBtn.onclick = null;
      document.removeEventListener('keydown', onKeydown);
    }

    function onKeydown(e) {
      if (e.key === 'Escape') cleanup();
      if (e.key === 'Enter' && !createBtn.disabled) handleCreate();
    }

    function handleCreate() {
      const name = nameInput.value.trim();
      const templateKey = templateSelector.value;
      if (!name) return;
      onCreate(name, templateKey);
      cleanup();
    }

    createBtn.onclick = handleCreate;
    cancelBtn.onclick = cleanup;
    document.addEventListener('keydown', onKeydown);
  }
};
