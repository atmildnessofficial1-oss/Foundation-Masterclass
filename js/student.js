document.querySelectorAll('[data-progress]').forEach((element) => {
  element.style.width = element.dataset.progress;
});
