/* The chicken runs along the ground as you scroll, facing the scroll direction.
   At the bottom of the page it turns around and asks if you want to go back up. */
(() => {
  "use strict";

  const Game = window.Game;
  const { root, chick, mk, SP } = Game;

  let lastY = scrollY;
  let lastMove = 0;
  let dir = 1;

  // The chicken drives a car back up, but only after the bubble's button is pressed.
  // Scrolling by hand (wheel, touch, keys) gets it out of the car and running again.
  chick.style.setProperty("--car", SP.car.url);
  chick.style.setProperty("--sit", SP.chickSit.url);
  const stopRiding = () => chick.classList.remove("riding");
  ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, stopRiding, { passive: true }));

  // Speech bubble shown above the chicken at the end of the page
  const bubble = mk("chick-bubble");
  const text = mk("chick-bubble-text", "p");
  text.textContent = "Should we go up?";
  const up = mk("btn btn-sm", "button");
  up.type = "button";
  up.textContent = "Back to top ↑";
  up.addEventListener("click", () => {
    chick.classList.add("riding");
    scrollTo({ top: 0 });
    bubble.classList.remove("show");
  });
  bubble.append(text, up);
  document.body.append(bubble);

  function run() {
    const max = root.scrollHeight - innerHeight;
    if (scrollY !== lastY) {
      dir = scrollY > lastY ? 1 : -1;
      lastY = scrollY;
      lastMove = performance.now();
    }
    const atEnd = max > 0 && scrollY >= max - 2;
    chick.style.setProperty("--x", (max > 0 ? (scrollY / max) * (innerWidth - 56) : 0) + "px");
    // At the end the chicken looks back to the left, toward the way up
    chick.style.setProperty("--dir", atEnd ? -1 : dir);
    bubble.classList.toggle("show", atEnd);
    if (scrollY <= 1) stopRiding(); // made it to the top
  }
  addEventListener("scroll", run, { passive: true });
  addEventListener("resize", run);

  // Flip between the two running frames while the page is moving
  setInterval(() => {
    const moving = performance.now() - lastMove < 160;
    chick.classList.toggle("f2", moving && !chick.classList.contains("f2"));
  }, 130);

  Game.run = run;
})();
