document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy-target]");
  if (!button) return;

  const targetId = button.getAttribute("data-copy-target");
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (!target) return;

  const value = target.value ?? target.textContent ?? "";
  if (!value) return;

  const hint = button.parentElement?.querySelector(".prompt__hint");

  navigator.clipboard
    .writeText(value)
    .then(() => {
      if (hint) {
        hint.textContent = "Prompt copied. Reuse it exactly to keep the system consistent.";
      }
    })
    .catch(() => {
      if (hint) {
        hint.textContent = "We could not copy this automatically. Select the text and copy it manually.";
      }
    });
});

