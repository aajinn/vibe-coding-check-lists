const Renderer = {
  section(sectionDef, index, state) {
    const colors = COLOR_CLASSES[sectionDef.color] || COLOR_CLASSES.zinc;
    const expanded = state?.expanded ?? false;
    const checkedItems = state?.checkedItems ?? sectionDef.items.map(() => false);

    const itemsHTML = sectionDef.items.map((item, i) => `
      <label class="flex items-start gap-2.5 py-0.5 group cursor-pointer">
        <input
          type="checkbox"
          class="mt-0.5 w-4 h-4 ${colors.checkbox} flex-shrink-0"
          data-section-index="${index}"
          data-item-index="${i}"
          ${checkedItems[i] ? 'checked' : ''}
        />
        <span class="text-sm leading-relaxed text-zinc-400 group-hover:text-zinc-200 transition-colors" data-item-text="${item.replace(/"/g, '&quot;')}">
          ${item}
        </span>
      </label>
    `).join('');

    return `
      <div class="
        w-full lg:w-[calc(50%-0.75rem)]
        rounded-3xl border p-6
        ${colors.card}
        transition-colors duration-300
        hover:${colors.card.replace('/30', '/50')}
        min-h-[100px] flex flex-col
      ">
        <div class="flex justify-between items-start gap-3 mb-5">
          <div class="min-w-0">
            <h2 class="text-xl font-bold ${colors.title} leading-snug">${sectionDef.title}</h2>
            <span class="text-xs font-medium text-zinc-600 mt-1 block">
              ${sectionDef.items.length} ${sectionDef.items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            class="p-1.5 rounded-lg hover:bg-zinc-800/30 transition-colors text-zinc-500 hover:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-500 flex-shrink-0 -mr-1 -mt-1"
            aria-expanded="${expanded}"
            aria-label="${expanded ? 'Collapse section' : 'Expand section'}"
            aria-controls="section-${index}"
            data-section-index="${index}"
            id="toggle-section-${index}">
            <svg class="w-4 h-4 transition-transform duration-200" id="toggle-icon-${index}" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style="transform: ${expanded ? 'rotate(180deg)' : 'rotate(0deg)'};">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>
        </div>
        <div id="section-${index}" class="space-y-1.5 overflow-hidden transition-max-height duration-300" style="max-height: ${expanded ? sectionDef.items.length * 40 + 'px' : '0'};">
          ${itemsHTML}
        </div>
      </div>
    `;
  },

  render(container, project, template, onSave) {
    if (!project || !template) {
      container.innerHTML = '<div class="w-full text-center py-20"><p class="text-zinc-600 text-lg">No project selected.</p></div>';
      return;
    }

    container.innerHTML = template.sections
      .map((s, i) => Renderer.section(s, i, project.sections[i]))
      .join('');

    template.sections.forEach((sectionDef, i) => {
      const btn = document.getElementById(`toggle-section-${i}`);
      const icon = document.getElementById(`toggle-icon-${i}`);
      const content = document.getElementById(`section-${i}`);

      if (btn && icon && content) {
        btn.addEventListener('click', () => {
          const isOpen = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', String(!isOpen));
          btn.setAttribute('aria-label', isOpen ? 'Expand section' : 'Collapse section');
          icon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
          content.style.maxHeight = isOpen ? '0' : content.scrollHeight + 'px';
          onSave();
        });
      }
    });
  }
};
