export function createDedication() {
  const modal = document.getElementById("dedicationModal");
  if (!modal) return { open: () => {}, close: () => {} };

  function open() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close-modal]").forEach(element => {
    element.addEventListener("click", close);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) close();
  });

  return { open, close };
}
