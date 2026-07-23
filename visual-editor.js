(function () {
  if (!new URLSearchParams(window.location.search).has("editor")) return;

  const storageKey = "fimi-v3-visual-editor-state";
  const root = document.documentElement;
  const main = document.querySelector("main");
  if (!main) return;

  const typeControls = [
    ["Hero", "--type-hero", 32, 92],
    ["Display large", "--type-display-lg", 38, 116],
    ["Display", "--type-display", 30, 76],
    ["Section heading", "--type-section", 26, 64],
    ["Statement", "--type-statement", 34, 92],
    ["Card title", "--type-card-title", 18, 42],
    ["Large body", "--type-body-lg", 16, 30],
    ["Body", "--type-body", 14, 22],
    ["Small body", "--type-body-sm", 13, 20],
    ["Navigation", "--type-ui-sm", 10, 16],
  ];

  const defaultState = {
    enabled: false,
    selectedId: "",
    tokens: {},
    sections: {},
    order: [],
    text: {},
    custom: [],
  };

  let state = readState();
  let selected = null;
  let textMode = false;
  let panel;
  let previewExit;
  let listNode;
  let selectedNameNode;
  let labels = new Map();

  function readState() {
    try {
      return { ...defaultState, ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
    } catch (_) {
      return { ...defaultState };
    }
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function slug(text) {
    return (text || "section")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 42);
  }

  function getSections() {
    return [...main.children].filter((node) => node.tagName === "SECTION");
  }

  function getLabel(section, index) {
    const explicit = section.dataset.veLabel;
    if (explicit) return explicit;
    const heading = section.querySelector("h1, h2, .bar");
    const text = heading ? heading.textContent.trim().replace(/\s+/g, " ") : "";
    return text || `Section ${index + 1}`;
  }

  function prepareSections() {
    getSections().forEach((section, index) => {
      if (!section.dataset.veId) {
        const key = section.id || section.classList[0] || `section-${index + 1}`;
        section.dataset.veId = `${index + 1}-${slug(key)}`;
      }
      section.dataset.veLabel = getLabel(section, index);
      section.style.position = section.style.position || "relative";
      assignTextIds(section);
    });
  }

  function createCustomSection(block) {
    const section = document.createElement("section");
    section.className = "ve-custom-section";
    section.dataset.veId = block.id;
    section.dataset.veLabel = block.label;
    section.innerHTML = `
      <div class="container">
        <div class="ve-custom-card">
          <p class="bar"><span></span> ${escapeHtml(block.kicker)}</p>
          <h2>${escapeHtml(block.title)}</h2>
          <p>${escapeHtml(block.body)}</p>
          <a class="section-cta" href="${escapeAttribute(block.href)}">${escapeHtml(block.cta)}</a>
        </div>
      </div>
    `;
    main.appendChild(section);
  }

  function restoreCustomBlocks() {
    state.custom.forEach((block) => {
      if (!document.querySelector(`[data-ve-id="${CSS.escape(block.id)}"]`)) createCustomSection(block);
    });
  }

  function applyOrder() {
    if (!state.order.length) return;
    const byId = new Map(getSections().map((section) => [section.dataset.veId, section]));
    state.order.forEach((id) => {
      const section = byId.get(id);
      if (section) main.appendChild(section);
    });
  }

  function applyState() {
    Object.entries(state.tokens || {}).forEach(([name, value]) => {
      if (value) root.style.setProperty(name, `${value}px`);
    });

    getSections().forEach((section) => {
      const id = section.dataset.veId;
      const settings = state.sections[id] || {};
      section.classList.toggle("ve-hidden-section", Boolean(settings.hidden));
      section.style.paddingTop = settings.paddingTop === undefined ? "" : `${settings.paddingTop}px`;
      section.style.paddingBottom = settings.paddingBottom === undefined ? "" : `${settings.paddingBottom}px`;
      section.style.marginTop = settings.marginTop === undefined ? "" : `${settings.marginTop}px`;
      section.style.marginBottom = settings.marginBottom === undefined ? "" : `${settings.marginBottom}px`;
    });

    Object.entries(state.text || {}).forEach(([id, html]) => {
      const node = document.querySelector(`[data-ve-text-id="${CSS.escape(id)}"]`);
      if (node) node.innerHTML = html;
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value).replace(/'/g, "&#39;");
  }

  function makeButton(text, className, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `ve-btn ${className || ""}`.trim();
    button.textContent = text;
    button.addEventListener("click", action);
    return button;
  }

  function makeRange(label, key, min, max, value, onInput) {
    const field = document.createElement("div");
    field.className = "ve-field";
    const row = document.createElement("div");
    row.className = "ve-row";
    const labelNode = document.createElement("label");
    labelNode.textContent = label;
    const valueNode = document.createElement("span");
    valueNode.className = "ve-value";
    valueNode.textContent = `${value}px`;
    row.append(labelNode, valueNode);

    const input = document.createElement("input");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = "1";
    input.value = String(value);
    input.dataset.key = key;
    input.addEventListener("input", () => {
      valueNode.textContent = `${input.value}px`;
      onInput(Number(input.value));
    });

    field.append(row, input);
    return field;
  }

  function currentTokenPx(token) {
    const probe = document.createElement("span");
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.fontSize = `var(${token})`;
    probe.textContent = "M";
    document.body.appendChild(probe);
    const size = Math.round(parseFloat(getComputedStyle(probe).fontSize));
    probe.remove();
    return state.tokens[token] || size || 16;
  }

  function buildPanel() {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "ve-toggle";
    toggle.textContent = "Design editor";
    toggle.addEventListener("click", () => setEditorOpen(!panel.classList.contains("is-open")));
    document.body.appendChild(toggle);

    panel = document.createElement("aside");
    panel.className = "ve-panel";
    panel.setAttribute("aria-label", "Visual design editor");
    panel.innerHTML = `
      <div class="ve-head">
        <div>
          <strong>FIMI visual editor</strong>
          <span>Edit spacing, type, order, visibility, and copy in this browser.</span>
          <em class="ve-live-pill">Live preview on</em>
        </div>
        <button class="ve-close" type="button" aria-label="Close editor">×</button>
      </div>
      <div class="ve-body"></div>
    `;
    document.body.appendChild(panel);
    panel.querySelector(".ve-close").addEventListener("click", () => setEditorOpen(false));

    previewExit = document.createElement("button");
    previewExit.type = "button";
    previewExit.className = "ve-preview-exit";
    previewExit.textContent = "Exit preview";
    previewExit.addEventListener("click", () => setPreviewMode(false));
    document.body.appendChild(previewExit);

    const body = panel.querySelector(".ve-body");

    const sectionsGroup = document.createElement("section");
    sectionsGroup.className = "ve-group";
    sectionsGroup.innerHTML = `
      <p class="ve-group-title">Sections <span class="ve-selected-badge">none selected</span></p>
      <div class="ve-section-list"></div>
    `;
    selectedNameNode = sectionsGroup.querySelector(".ve-selected-badge");
    listNode = sectionsGroup.querySelector(".ve-section-list");
    body.appendChild(sectionsGroup);

    const sectionTools = document.createElement("section");
    sectionTools.className = "ve-group";
    sectionTools.innerHTML = `<p class="ve-group-title">Selected Section</p>`;
    const sectionButtons = document.createElement("div");
    sectionButtons.className = "ve-button-row";
    sectionButtons.append(
      makeButton("Clean preview", "primary", () => setPreviewMode(true)),
      makeButton("Move up", "", () => moveSelected(-1)),
      makeButton("Move down", "", () => moveSelected(1)),
      makeButton("Hide/delete", "warn", () => hideSelected()),
      makeButton("Show all", "", () => showAll()),
      makeButton("Edit text live", "", () => toggleTextMode())
    );
    sectionTools.appendChild(sectionButtons);
    sectionTools.appendChild(makeRange("Padding top", "paddingTop", 0, 180, 0, (value) => setSectionMetric("paddingTop", value)));
    sectionTools.appendChild(makeRange("Padding bottom", "paddingBottom", 0, 180, 0, (value) => setSectionMetric("paddingBottom", value)));
    sectionTools.appendChild(makeRange("Margin above", "marginTop", 0, 180, 0, (value) => setSectionMetric("marginTop", value)));
    sectionTools.appendChild(makeRange("Margin below", "marginBottom", 0, 180, 0, (value) => setSectionMetric("marginBottom", value)));
    body.appendChild(sectionTools);

    const typeGroup = document.createElement("section");
    typeGroup.className = "ve-group";
    typeGroup.innerHTML = `<p class="ve-group-title">Typography Scale</p>`;
    typeControls.forEach(([label, token, min, max]) => {
      typeGroup.appendChild(makeRange(label, token, min, max, currentTokenPx(token), (value) => {
        state.tokens[token] = value;
        root.style.setProperty(token, `${value}px`);
        saveState();
      }));
    });
    body.appendChild(typeGroup);

    const addGroup = document.createElement("section");
    addGroup.className = "ve-group";
    addGroup.innerHTML = `
      <p class="ve-group-title">Add Section</p>
      <div class="ve-field"><label>Title</label><input class="ve-add-title" type="text" value="Start with evidence leaders can use" /></div>
      <div class="ve-field"><label>Description</label><textarea class="ve-add-body">Add a short story, CTA, or stakeholder message here. You can edit it directly on the page after adding.</textarea></div>
      <div class="ve-button-row"></div>
    `;
    addGroup.querySelector(".ve-button-row").appendChild(makeButton("Add CTA block", "primary", () => addCustomBlock(addGroup)));
    body.appendChild(addGroup);

    const exportGroup = document.createElement("section");
    exportGroup.className = "ve-group";
    exportGroup.innerHTML = `
      <p class="ve-group-title">Save / Handoff</p>
      <p class="ve-muted">Export gives me the exact browser edits to apply permanently. Reset clears only editor overrides.</p>
      <div class="ve-button-row" style="margin-top: 12px;"></div>
      <div class="ve-field"><textarea class="ve-export-box" readonly placeholder="Exported settings appear here."></textarea></div>
    `;
    const exportButtons = exportGroup.querySelector(".ve-button-row");
    exportButtons.append(
      makeButton("Export edits", "primary", () => exportEdits(exportGroup)),
      makeButton("Reset browser edits", "warn", resetEdits)
    );
    body.appendChild(exportGroup);

    refreshSectionList();
  }

  function setEditorOpen(isOpen) {
    panel.classList.toggle("is-open", isOpen);
    state.enabled = isOpen;
    document.body.classList.toggle("ve-enabled", isOpen);
    if (selected) selected.classList.toggle("ve-selected-section", isOpen);
    if (!isOpen) setPreviewMode(false);
    saveState();
    refreshLabels();
  }

  function setPreviewMode(isPreviewing) {
    document.body.classList.toggle("ve-previewing", isPreviewing);
    if (!isPreviewing && state.enabled) panel.classList.add("is-open");
    refreshLabels();
  }

  function refreshSectionList() {
    if (!listNode) return;
    listNode.innerHTML = "";
    getSections().forEach((section, index) => {
      const id = section.dataset.veId;
      const item = document.createElement("button");
      item.type = "button";
      item.className = "ve-section-item";
      item.classList.toggle("is-active", selected && selected.dataset.veId === id);
      item.innerHTML = `<span>${escapeHtml(section.dataset.veLabel)}</span><small>${index + 1}</small>`;
      item.addEventListener("click", () => selectSection(section, true));
      listNode.appendChild(item);
    });
  }

  function refreshLabels() {
    labels.forEach((label) => label.remove());
    labels = new Map();
    if (!document.body.classList.contains("ve-enabled")) return;

    getSections().forEach((section, index) => {
      const label = document.createElement("div");
      label.className = "ve-section-label";
      label.textContent = `${index + 1}. ${section.dataset.veLabel}`;
      document.body.appendChild(label);
      labels.set(section, label);
      const rect = section.getBoundingClientRect();
      label.style.left = `${Math.max(8, rect.left + window.scrollX + 10)}px`;
      label.style.top = `${Math.max(8, rect.top + window.scrollY + 10)}px`;
    });
  }

  function selectSection(section, scrollToIt) {
    if (!section) return;
    if (selected) selected.classList.remove("ve-selected-section");
    selected = section;
    selected.classList.toggle("ve-selected-section", document.body.classList.contains("ve-enabled"));
    state.selectedId = section.dataset.veId;
    selectedNameNode.textContent = section.dataset.veLabel.slice(0, 24);
    syncSelectedControls();
    refreshSectionList();
    if (scrollToIt) section.scrollIntoView({ behavior: "smooth", block: "center" });
    saveState();
  }

  function syncSelectedControls() {
    if (!selected || !panel) return;
    ["paddingTop", "paddingBottom", "marginTop", "marginBottom"].forEach((key) => {
      const input = panel.querySelector(`input[data-key="${key}"]`);
      if (!input) return;
      const inlineValue = selected.style[key] ? parseFloat(selected.style[key]) : NaN;
      const computedValue = parseFloat(getComputedStyle(selected)[key]);
      const value = Math.round(Number.isFinite(inlineValue) ? inlineValue : computedValue || 0);
      input.value = String(Math.min(Number(input.max), Math.max(Number(input.min), value)));
      const valueNode = input.closest(".ve-field")?.querySelector(".ve-value");
      if (valueNode) valueNode.textContent = `${input.value}px`;
    });
  }

  function setSectionMetric(key, value) {
    if (!selected) return;
    const id = selected.dataset.veId;
    state.sections[id] = state.sections[id] || {};
    state.sections[id][key] = value;
    selected.style[key] = `${value}px`;
    saveState();
    refreshLabels();
  }

  function moveSelected(direction) {
    if (!selected) return;
    const sections = getSections();
    const index = sections.indexOf(selected);
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= sections.length) return;
    const target = sections[targetIndex];
    if (direction < 0) main.insertBefore(selected, target);
    else main.insertBefore(target, selected);
    state.order = getSections().map((section) => section.dataset.veId);
    saveState();
    refreshSectionList();
    refreshLabels();
  }

  function hideSelected() {
    if (!selected) return;
    const id = selected.dataset.veId;
    state.sections[id] = state.sections[id] || {};
    state.sections[id].hidden = true;
    selected.classList.add("ve-hidden-section");
    saveState();
    refreshSectionList();
  }

  function showAll() {
    Object.values(state.sections).forEach((settings) => {
      settings.hidden = false;
    });
    getSections().forEach((section) => section.classList.remove("ve-hidden-section"));
    saveState();
    refreshSectionList();
  }

  function textTargets(scope) {
    return [...scope.querySelectorAll("h1, h2, h3, p, small, figcaption, a.section-cta, a.button-link, .hero-actions a, .pathway-cta")];
  }

  function assignTextIds(scope) {
    textTargets(scope).forEach((node, index) => {
      if (!node.dataset.veTextId) node.dataset.veTextId = `${scope.dataset.veId}-text-${index}`;
    });
  }

  function toggleTextMode() {
    if (!selected) return;
    textMode = !textMode;
    assignTextIds(selected);
    textTargets(selected).forEach((node) => {
      node.contentEditable = textMode ? "true" : "false";
      node.classList.toggle("ve-editable-text", textMode);
      node.addEventListener("blur", saveTextNode);
      node.addEventListener("input", saveTextNode);
    });
  }

  function saveTextNode(event) {
    const node = event.currentTarget;
    if (!node.dataset.veTextId) return;
    state.text[node.dataset.veTextId] = node.innerHTML;
    saveState();
  }

  function addCustomBlock(group) {
    const id = `custom-${Date.now()}`;
    const title = group.querySelector(".ve-add-title").value.trim() || "New section";
    const body = group.querySelector(".ve-add-body").value.trim() || "Add body copy here.";
    const block = {
      id,
      label: title,
      kicker: "New section",
      title,
      body,
      cta: "Edit this CTA",
      href: "#resources",
    };
    state.custom.push(block);
    createCustomSection(block);
    state.order = getSections().map((section) => section.dataset.veId);
    saveState();
    selectSection(document.querySelector(`[data-ve-id="${CSS.escape(id)}"]`), true);
    refreshLabels();
  }

  function exportEdits(group) {
    const payload = {
      exportedAt: new Date().toISOString(),
      page: "FIMI Homepage Mockup v3",
      state,
    };
    const text = JSON.stringify(payload, null, 2);
    const box = group.querySelector(".ve-export-box");
    box.value = text;
    box.focus();
    box.select();
    navigator.clipboard?.writeText(text).catch(() => {});
  }

  function resetEdits() {
    localStorage.removeItem(storageKey);
    window.location.reload();
  }

  function attachSectionClicking() {
    main.addEventListener("click", (event) => {
      if (!document.body.classList.contains("ve-enabled")) return;
      const section = event.target.closest("main > section");
      if (!section) return;
      if (!textMode) event.preventDefault();
      selectSection(section, false);
    }, true);
  }

  restoreCustomBlocks();
  prepareSections();
  applyOrder();
  prepareSections();
  applyState();
  buildPanel();
  attachSectionClicking();

  const initial = state.selectedId
    ? document.querySelector(`[data-ve-id="${CSS.escape(state.selectedId)}"]`)
    : getSections()[0];
  if (initial) selectSection(initial, false);
  if (state.enabled || new URLSearchParams(window.location.search).has("editor")) setEditorOpen(true);

  window.addEventListener("scroll", refreshLabels, { passive: true });
  window.addEventListener("resize", refreshLabels);
})();
