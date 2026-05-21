const STORE_KEY = 'vibe-checklist-data';

const Store = {
  load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn('Failed to load data', e);
    }
    return { projects: [], activeProjectId: null };
  },

  save(data) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Failed to save data', e);
    }
  },

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  },

  getActive(data) {
    if (!data.activeProjectId) return null;
    return data.projects.find(p => p.id === data.activeProjectId) || null;
  },

  create(data, name, templateKey) {
    const template = TEMPLATES[templateKey];
    if (!template) return null;

    const sections = template.sections.map(s => ({
      expanded: false,
      checkedItems: s.items.map(() => false)
    }));

    const project = {
      id: Store.generateId(),
      name: name.trim(),
      template: templateKey,
      sections,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    data.projects.push(project);
    data.activeProjectId = project.id;
    Store.save(data);
    return project;
  },

  switchTo(data, id) {
    if (!data.projects.find(p => p.id === id)) return false;
    data.activeProjectId = id;
    Store.save(data);
    return true;
  },

  delete(data, id) {
    const idx = data.projects.findIndex(p => p.id === id);
    if (idx === -1) return false;
    data.projects.splice(idx, 1);
    if (data.activeProjectId === id) {
      data.activeProjectId = data.projects.length > 0 ? data.projects[0].id : null;
    }
    Store.save(data);
    return true;
  },

  ensureDefault(data) {
    if (data.projects.length === 0) {
      Store.create(data, 'My Project', DEFAULT_TEMPLATE);
    } else if (!data.activeProjectId || !data.projects.find(p => p.id === data.activeProjectId)) {
      data.activeProjectId = data.projects[0].id;
      Store.save(data);
    }
  }
};
