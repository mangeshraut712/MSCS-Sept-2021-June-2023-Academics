"use strict";
const capacity = 3;
function change(available, delta) {
  if (!Number.isInteger(available) || available < 0 || available > capacity ||
      (delta !== 1 && delta !== -1)) throw new RangeError("Invalid inventory change");
  return Math.min(capacity, Math.max(0, available + delta));
}

if (typeof module !== "undefined") module.exports = {change};
if (typeof document !== "undefined") {
  const rent = document.querySelector("#rent");
  const giveBack = document.querySelector("#giveBack");
  let available = capacity;
  function render() {
    document.querySelector("output").textContent = available + " of " + capacity + " available";
    document.querySelector("progress").value = available;
    // Keep a focused control reachable even at the inventory limit.
    rent.setAttribute("aria-disabled", String(available === 0));
    giveBack.setAttribute("aria-disabled", String(available === capacity));
  }
  for (const [button, delta] of [[rent, -1], [giveBack, 1]]) {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      available = change(available, delta);
      render();
    });
  }
  render();
}
