const container = document.getElementById('checklist');
if (!container) throw new Error('Missing #checklist element');

let data = Store.load();
Store.ensureDefault(data);

function saveState() {
  const project = Store.getActive(data);
  if (!project) return;

  const template = TEMPLATES[project.template];
  if (!template) return;

  project.sections = template.sections.map((sectionDef, i) => {
    const btn = document.getElementById(`toggle-section-${i}`);
    const checkboxes = container.querySelectorAll(`input[type="checkbox"][data-section-index="${i}"]`);
    return {
      expanded: btn ? btn.getAttribute('aria-expanded') === 'true' : false,
      checkedItems: Array.from(checkboxes).map(cb => cb.checked)
    };
  });

  project.updatedAt = new Date().toISOString();
  Store.save(data);
}

function render() {
  const project = Store.getActive(data);
  const template = project ? TEMPLATES[project.template] : null;
  Renderer.render(container, project, template, saveState);
  UI.renderProjectBar('project-selector', data.projects, data.activeProjectId);
}

function refresh() {
  UI.renderProjectBar('project-selector', data.projects, data.activeProjectId);
  render();
}

function showToast(text) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');
  if (!toast || !toastText) return;

  toastText.textContent = text;
  toast.classList.remove('hidden');
  toast.classList.add('opacity-0', 'translate-y-2');

  requestAnimationFrame(() => {
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('transition-all', 'duration-300', 'opacity-100', 'translate-y-0');
  });

  clearTimeout(toast._hide);
  toast._hide = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    toast.classList.remove('opacity-100', 'translate-y-0');
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 2000);
}

container.addEventListener('change', (e) => {
  if (e.target.type === 'checkbox') {
    if (e.target.checked) {
      const span = e.target.nextElementSibling;
      const text = span?.textContent?.trim();
      if (text) {
        navigator.clipboard.writeText(text).catch(() => {});
        showToast(text);
      }
    }
    saveState();
  }
});

document.getElementById('project-selector')?.addEventListener('change', () => {
  saveState();
  if (Store.switchTo(data, document.getElementById('project-selector').value)) {
    refresh();
  }
});

document.getElementById('new-project-btn')?.addEventListener('click', () => {
  UI.showNewProjectModal((name, templateKey) => {
    Store.create(data, name, templateKey);
    refresh();
  });
});

document.getElementById('delete-project-btn')?.addEventListener('click', () => {
  const project = Store.getActive(data);
  if (!project || data.projects.length <= 1) {
    alert('Cannot delete the last project.');
    return;
  }
  if (!confirm(`Delete "${project.name}"? This cannot be undone.`)) return;
  Store.delete(data, project.id);
  Store.ensureDefault(data);
  refresh();
});

render();

console.log(`Loaded ${data.projects.length} project(s), active: "${(Store.getActive(data) || {}).name}"`);
