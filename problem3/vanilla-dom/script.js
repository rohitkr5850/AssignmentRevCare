let domUpdates = 0;

document.getElementById("changeVanilla").addEventListener("click", () => {
  document.getElementById("title").textContent = "Title changed with Vanilla JS";
  domUpdates++;
  document.getElementById("domCount").textContent = domUpdates;
});
