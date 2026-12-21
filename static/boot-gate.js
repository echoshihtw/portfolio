// A once-per-tab editorial cover before the homepage. It has no loading
// sequence: the visitor enters when ready, and can replay it from the footer.
(() => {
  const KEY = "echo-gate-seen";
  const gate = document.getElementById("boot-gate");
  const enterBtn = document.getElementById("boot-gate-enter");
  if (!gate || !enterBtn) return;

  let seen = false;
  try {
    seen = sessionStorage.getItem(KEY) === "1";
  } catch {
    seen = false;
  }

  // An introduction belongs at the front door. A visitor who lands on a post
  // or the gallery came for that page, so it is never in their way.
  // A link to a section (/#about) came for that section, so it skips it too.
  const home =
    (location.pathname === "/" || location.pathname === "/index.html") &&
    !location.hash;

  if (seen || !home) {
    gate.remove();
    return;
  }

  // The cover introduces the top of the page, so the page waits there: it
  // cannot scroll behind the cover, and a reload does not restore an old
  // position. Entering hands it back.
  history.scrollRestoration = "manual";
  scrollTo(0, 0);
  document.documentElement.style.overflow = "hidden";

  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    // Ignore storage failures, worst case the gate replays.
  }

  let dismissed = false;

  // The cover is a curtain: a scroll or a swipe pulls it up, and the page
  // waits still underneath. The curtain eases toward the hand each frame, so
  // a notched wheel glides instead of jumping. When the hand stops, it snaps:
  // past a tenth of the screen (one wheel notch) it rises, otherwise it drops back.
  const FOLLOW = 0.35; // share of the gap to the hand closed each frame
  const STILL_MS = 90; // no movement for this long means the hand has stopped
  const LIFT_AT = 0.1; // share of the screen pulled that lifts it
  const RISE_PX = 64; // how much further it rises as it fades
  let target = 0;
  let pulled = 0;
  let frame = 0;
  let settleTimer = null;
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function pull(by) {
    if (dismissed) return;
    if (reduced()) return by > 0 && lift();
    target = Math.min(Math.max(target + by, 0), innerHeight);
    if (!frame) frame = requestAnimationFrame(follow);
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, STILL_MS);
  }

  function follow() {
    frame = 0;
    if (dismissed) return;
    pulled += (target - pulled) * FOLLOW;
    if (Math.abs(target - pulled) < 0.5) pulled = target;
    gate.style.transform = `translateY(${-pulled}px)`;
    if (pulled !== target) frame = requestAnimationFrame(follow);
  }

  function settle() {
    if (dismissed || !target) return;
    if (target > innerHeight * LIFT_AT) return lift();
    cancelAnimationFrame(frame);
    frame = 0;
    const from = pulled;
    pulled = target = 0;
    gate.style.transform = "";
    gate.animate(
      [{ transform: `translateY(${-from}px)` }, { transform: "none" }],
      { duration: motion("--motion-short", 150), easing: motionCurve() }
    );
  }

  function lift() {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(settleTimer);
    cancelAnimationFrame(frame);
    document.getElementById("app")?.removeAttribute("inert");
    scrollTo(0, 0);
    if (reduced()) {
      gate.remove();
      return release();
    }
    // It rises a little further and fades as it goes: a short move, so the
    // eye stays free for the hero, which starts once it has gone.
    const from = pulled;
    const rise = Math.min(innerHeight * 0.08, RISE_PX);
    gate
      .animate(
        [
          { transform: `translateY(${-from}px)`, opacity: 1 },
          { transform: `translateY(${-from - rise}px)`, opacity: 0 },
        ],
        {
          duration: motion("--motion-base", 250),
          easing: motionCurve(),
          fill: "forwards",
        }
      )
      .finished.then(() => {
        gate.remove();
        release();
      });
  }

  function motion(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name);
    return parseFloat(v) || fallback;
  }
  function motionCurve() {
    return (
      getComputedStyle(document.documentElement)
        .getPropertyValue("--motion-enter")
        .trim() || "cubic-bezier(.05,.7,.1,1)"
    );
  }

  // The page is handed back once the cover has gone, so the rest of the
  // flick that entered does not carry it away.
  function release() {
    document.documentElement.style.overflow = "";
    history.scrollRestoration = "auto";
    // The hero's one move waits for this, so the two never overlap.
    document.dispatchEvent(new Event("cover:gone"));
  }

  enterBtn.addEventListener("click", lift);
  // A scroll or a swipe pulls the curtain, and a key that moves down the page
  // lifts it, so the most natural move never meets a wall.
  // Firefox can count a wheel notch in lines or pages, not pixels.
  const wheelPx = (e) => e.deltaY * [1, 40, innerHeight][e.deltaMode];
  gate.addEventListener("wheel", (e) => pull(wheelPx(e)), { passive: true });
  let touchY = null;
  gate.addEventListener("touchstart", (e) => (touchY = e.touches[0].clientY), {
    passive: true,
  });
  gate.addEventListener(
    "touchmove",
    (e) => {
      if (touchY === null) return;
      const y = e.touches[0].clientY;
      pull(touchY - y);
      touchY = y;
    },
    { passive: true }
  );
  gate.addEventListener("touchcancel", settle, { passive: true });
  gate.addEventListener("touchend", settle, {
    passive: true,
  });
  addEventListener("keydown", (e) => {
    if (
      ["ArrowDown", "PageDown", "End", " "].includes(e.key) &&
      !(e.target instanceof HTMLInputElement)
    )
      lift();
  });
  // The page behind is out of reach until the visitor enters, as a modal
  // dialog's would be. It is parsed after this script, so wait for it.
  document.addEventListener("DOMContentLoaded", () => {
    if (!dismissed) document.getElementById("app")?.setAttribute("inert", "");
  });
  // A modal dialog takes focus, so a keyboard or screen reader starts on it.
  enterBtn.focus();

  const themeToggle = document.getElementById("boot-gate-theme-toggle");
  const isLight = document.documentElement.dataset.theme === "light";

  if (themeToggle) {
    // Checked = dark, same convention as the real header ThemeSwitch.
    themeToggle.checked = !isLight;
    themeToggle.addEventListener("change", () => {
      const nextTheme = themeToggle.checked ? "dark" : "light";

      document.documentElement.dataset.theme = nextTheme;
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
      try {
        localStorage.setItem("echo-theme", nextTheme);
      } catch {
        // Ignore storage failures, the toggle still works this visit.
      }
    });
  }
})();
