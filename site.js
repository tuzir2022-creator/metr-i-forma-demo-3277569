const menu = document.querySelector(".mobile-nav");
menu.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
menu.querySelector("nav").addEventListener("click", event => {
  if (event.target.closest("a")) menu.open = false;
});

const catalog = document.querySelector("[data-catalog]");
if (catalog) {
  const filters = catalog.querySelector(".filters");
  const buttons = [...filters.querySelectorAll("button")];
  const cards = [...catalog.querySelectorAll("[data-group]")];
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const control of buttons) control.setAttribute("aria-pressed", String(control === button));
      for (const card of cards) card.hidden = button.dataset.filter !== "all" && button.dataset.filter !== card.dataset.group;
      catalog.querySelector("[data-filter-status]").textContent = "Показано решений: " + cards.filter(card => !card.hidden).length;
    });
  }
}

const form = document.querySelector("#request-form");
if (form) {
  const topic = form.querySelector("#topic");
  const message = form.querySelector("#message");
  const result = form.querySelector("#result");
  const draft = form.querySelector("#draft");
  const copyStatus = form.querySelector("#copy-status");
  const preselected = new URLSearchParams(location.search).get("topic");
  if ([...topic.options].some(option => option.value === preselected)) topic.value = preselected;

  function clearDraft() {
    message.setCustomValidity("");
    result.hidden = true;
    copyStatus.textContent = "";
  }
  topic.addEventListener("change", clearDraft);
  message.addEventListener("input", clearDraft);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const description = message.value.trim();
    if (!description) {
      message.setCustomValidity("Коротко опишите задачу.");
      message.reportValidity();
      return;
    }
    draft.value = "Здравствуйте! Хочу обсудить ремонт квартиры.\n\nУслуга: " + topic.selectedOptions[0].textContent + ".\n\n" + description;
    result.hidden = false;
    copyStatus.textContent = "";
    draft.focus();
  });
  form.querySelector("#copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      copyStatus.textContent = "Текст скопирован.";
    } catch {
      draft.focus();
      draft.select();
      copyStatus.textContent = "Текст выделен. Скопируйте его с клавиатуры или из меню.";
    }
  });
}
