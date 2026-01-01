const boxes = document.querySelectorAll(".box");
let draggedBox = null;

boxes.forEach(box => {
  box.addEventListener("dragstart", () => {
    draggedBox = box;
    box.classList.add("dragging");
  });

  box.addEventListener("dragend", () => {
    draggedBox = null;
    box.classList.remove("dragging");
    boxes.forEach(b => b.classList.remove("over"));
  });

  box.addEventListener("dragover", e => {
    e.preventDefault();
    box.classList.add("over");
  });

  box.addEventListener("dragleave", () => {
    box.classList.remove("over");
  });

  box.addEventListener("drop", () => {
    if (draggedBox !== box) {
      const temp = box.textContent;
      box.textContent = draggedBox.textContent;
      draggedBox.textContent = temp;
    }
    box.classList.remove("over");
  });
});
