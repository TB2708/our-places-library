export function createNavigation() {
  const screens = [...document.querySelectorAll(".screen")];
  const navButtons = [...document.querySelectorAll(".nav-button[data-screen]")];

  function showScreen(id) {
    const target = document.getElementById(id);
    if (!target) return;

    screens.forEach(screen => {
      screen.classList.toggle("active", screen.id === id);
    });

    navButtons.forEach(button => {
      button.classList.toggle("active", button.dataset.screen === id);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navButtons.forEach(button => {
    button.addEventListener("click", () => showScreen(button.dataset.screen));
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => showScreen(button.dataset.go));
  });

  return { showScreen };
}
