import { readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { expect, test } from "@playwright/test";
import { skipGate, WIDTHS } from "./helpers";

// Properties, not markup.
//
// The first version of this suite asserted the DOM: a header toggle, a
// floating nav, the hero's typing ghosts. Fifteen of those assertions were
// obsolete within a month, not because anything broke but because the design
// changed, and a test that fails when you change your mind is a chore rather
// than a guard.
//
// What survives a redesign is the set of things that must be true of any
// version of this site: it never scrolls sideways on a phone, it calls nobody
// but the font host, and no icon renders as an empty box. Those are decisions
// about what the site is, so a failure means a real regression.
//
// The page list is read from the build rather than written down, so adding a
// route covers it automatically and deleting one cannot leave a test pointing
// at a page that no longer exists.

const BUILD = "build";

function routes(): string[] {
  const found: string[] = [];

  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        // _app is the bundler's output, admin is not a page anyone reads.
        if (entry.name === "_app" || entry.name === "admin") continue;
        walk(full);
        continue;
      }
      if (!entry.name.endsWith(".html")) continue;
      const path = relative(BUILD, full).split(sep).join("/");
      found.push("/" + path.replace(/(index)?\.html$/, "").replace(/\/$/, ""));
    }
  };

  walk(BUILD);
  return [...new Set(found)].sort();
}

const PAGES = routes();

// The site calls no third party: fonts are served from the site itself.
const ALLOWED_HOSTS: string[] = [];

test.describe("every page", () => {
  test.beforeEach(({ page }) => skipGate(page));

  // A portfolio that scrolls sideways on a phone is the most visible kind of
  // broken, and the widths are the ones that caught real bugs: 414 is where
  // the theme toggle used to render off-screen.
  for (const width of WIDTHS) {
    test(`does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });

      const overflowing: string[] = [];
      for (const path of PAGES) {
        await page.goto(path);
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth
        );
        if (overflow > 0) overflowing.push(`${path} by ${overflow}px`);
      }

      expect(overflowing).toEqual([]);
    });
  }

  test("calls no third party", async ({ page }) => {
    const external = new Set<string>();
    page.on("request", (request) => {
      const host = new URL(request.url()).hostname;
      if (host === "localhost" || host === "127.0.0.1") return;
      if (ALLOWED_HOSTS.includes(host)) return;
      external.add(host);
    });

    for (const path of PAGES) {
      await page.goto(path);
      await page.evaluate(() => window.scrollTo(0, 99999));
      await page.waitForTimeout(400);
    }

    expect([...external]).toEqual([]);
  });

  // Every file a page asks for arrives. Vercel's own scripts exist only
  // on Vercel, so they are left out.
  test("loads every file it asks for", async ({ page }) => {
    const missing = new Set<string>();
    page.on("response", (r) => {
      const url = new URL(r.url());
      if (r.status() >= 400 && !url.pathname.startsWith("/_vercel/"))
        missing.add(`${r.status()} ${url.pathname}`);
    });
    for (const path of PAGES)
      await page.goto(path, { waitUntil: "networkidle" });
    expect([...missing]).toEqual([]);
  });

  // The calm studio has no handwriting face anywhere.
  test("uses no handwriting face", async ({ page }) => {
    const found: string[] = [];
    for (const path of PAGES) {
      await page.goto(path);
      const hand = await page.evaluate(
        () =>
          [...document.querySelectorAll("body *")].filter((el) =>
            getComputedStyle(el).fontFamily.includes("Permanent Marker")
          ).length
      );
      if (hand) found.push(`${path}: ${hand}`);
    }
    expect(found).toEqual([]);
  });

  // Icons used to fail silently: an unknown name 404'd at the icon API and the
  // element rendered as an empty gap. simple-icons has no `riverpod` and no
  // `zustand`, and both chips shipped like that for months. Icons are bundled
  // now, so an empty <svg> means one failed to register.
  test("renders no empty icons", async ({ page }) => {
    const empty: string[] = [];

    for (const path of PAGES) {
      await page.goto(path);
      await page.evaluate(() => window.scrollTo(0, 99999));
      await page.waitForTimeout(400);

      const blanks = await page.evaluate(() =>
        [...document.querySelectorAll("svg")]
          .filter((svg) => !svg.innerHTML.trim())
          .map((svg) => svg.parentElement?.className?.toString() ?? "unknown")
      );
      empty.push(...blanks.map((where) => `${path}: ${where}`));
    }

    expect(empty).toEqual([]);
  });
});

test.describe("Hero", () => {
  test.beforeEach(({ page }) => skipGate(page));

  // The signature is not readable as a name, so the hero types it.
  test("says whose page this is", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#home")).toContainText("Echo Shih");
  });
});

test.describe("Where I've worked", () => {
  test.beforeEach(({ page }) => skipGate(page));

  // Four jobs, four short quiet links, not four loud identical ones.
  test("offers each job's details quietly", async ({ page }) => {
    await page.goto("/");
    const links = page.locator("#work .reveal");
    await expect(links).toHaveCount(4);
    await expect(links.first()).toHaveText(/^\s*Details/);
    await expect(links.first()).toHaveClass(/quiet/);
  });
});

test.describe("Header", () => {
  test.beforeEach(({ page }) => skipGate(page));

  // A nav jump lands the section's title below the header, not under it.
  test("lands each nav jump below the header", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: /menu/i }).click();
    await page
      .locator("header.header")
      .getByRole("link", { name: "Work" })
      .click();
    await page.waitForTimeout(900);
    const header = await page.locator("header.header").boundingBox();
    const title = await page
      .locator("#selected-work .section-head")
      .boundingBox();
    expect(title!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
  });

  // Out of the way while reading down; back as soon as you scroll up.
  test("hides while scrolling down and returns on scroll up", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    const header = page.locator("header.header");
    const top = () => header.evaluate((el) => el.getBoundingClientRect().top);

    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(600);
    expect(await top()).toBeLessThan(-10);

    await page.mouse.wheel(0, -300);
    await page.waitForTimeout(600);
    expect(await top()).toBe(0);
  });
});

test.describe("Phone", () => {
  test.beforeEach(({ page }) => skipGate(page));

  // WCAG 2.2 target size: every link and button takes a tap anywhere in a
  // 24px band around its centre, even when it looks smaller.
  test("every link and button is at least 24px tall to a thumb", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const small = await page.evaluate(async () => {
      const misses: string[] = [];
      for (const el of document.querySelectorAll<HTMLElement>(
        "main a, main button, footer a, footer button"
      )) {
        if (!el.offsetParent) continue;
        el.scrollIntoView({ block: "center", behavior: "instant" });
        await new Promise((r) => requestAnimationFrame(r));
        const r = el.getBoundingClientRect();
        const x = r.left + Math.min(r.width / 2, 8);
        const cy = r.top + r.height / 2;
        for (const y of [cy - 11, cy + 11]) {
          const hit = document.elementFromPoint(x, y);
          if (
            !hit ||
            !(
              el === hit ||
              el.contains(hit) ||
              (hit.contains(el) && hit === el)
            )
          ) {
            misses.push(el.textContent!.trim().slice(0, 24));
            break;
          }
        }
      }
      return misses;
    });
    expect(small).toEqual([]);
  });
});

test.describe("Clio", () => {
  test.beforeEach(({ page }) => skipGate(page));

  // Four decisions, each a bold claim and one line on why it matters.
  test("states four decisions, each led by what it does", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    const list = page
      .locator("#projects .row")
      .first()
      .locator(".decisions")
      .first();
    await expect(list.locator("li")).toHaveCount(4);
    await expect(list.locator("li strong").first()).toHaveText(
      "It does one job."
    );
  });
});

test.describe("Echology", () => {
  test.beforeEach(({ page }) => skipGate(page));

  test("states its decisions in plain words, each led by what it does", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    const list = page
      .locator("#projects .row")
      .nth(1)
      .locator(".decisions")
      .first();
    await expect(list.locator("li strong").first()).toHaveText(
      "You choose the coins."
    );
    await expect(list).not.toContainText("UTXO");
  });
});

test.describe("Footer", () => {
  test.beforeEach(({ page }) => skipGate(page));

  // The header comes back on scroll up, so the footer points elsewhere only.
  test("links only to the other pages, and says nothing filler", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.locator("footer .footer-nav");
    await expect(nav.getByRole("link")).toHaveText([
      "Blog",
      "Gallery",
      "Résumé",
    ]);
    await expect(page.locator("footer")).not.toContainText("Built with");
  });
});

test.describe("Gallery", () => {
  test.beforeEach(({ page }) => skipGate(page));

  // A painting opens over the wall and closes back to the same spot.
  test("opens a painting in place, and closes back to the wall", async ({
    page,
  }) => {
    await page.goto("/gallery");
    const first = page.locator(".wall .frame").first();
    await first.scrollIntoViewIfNeeded();
    await first.click();
    const view = page.getByRole("dialog");
    await expect(view).toBeVisible();
    await expect(page).toHaveURL(/\/gallery$/);
    await page.keyboard.press("Escape");
    await expect(view).toBeHidden();
    await expect(first).toBeFocused();
  });

  // In the view, the paintings sit side by side: the arrows move between them.
  test("moves between paintings with the arrow keys", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/gallery");
    await page.locator(".wall .frame").nth(2).click();
    const count = page.getByRole("dialog").locator(".viewer-count");
    await expect(count).toHaveText(/^3 \/ \d+$/);
    await page.keyboard.press("ArrowRight");
    await expect(count).toHaveText(/^4 \/ /);
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(count).toHaveText(/^2 \/ /);
  });

  // Quick presses each move one painting, never back or twice.
  test("moves one painting per press, even when pressed quickly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/gallery");
    await page.locator(".wall .frame").nth(2).click();
    const count = page.getByRole("dialog").locator(".viewer-count");
    await expect(count).toHaveText(/^3 \//);
    for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight");
    await expect(count).toHaveText(/^6 \//);
  });
});

test.describe("Cover", () => {
  const gate = "#boot-gate";

  // Scenario 3: one wheel notch is enough, and the page starts at its top.
  test("lifts on one wheel notch and hands back the page at its top", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await page.mouse.move(640, 400);
    await page.mouse.wheel(0, 100);
    await expect(page.locator(gate)).toHaveCount(0);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    expect(
      await page.evaluate(() => document.documentElement.style.overflow)
    ).toBe("");
  });

  // Scenario 4: a pull that stops early drops back and waits.
  test("drops back when a pull stops short", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await page.mouse.move(640, 400);
    await page.mouse.wheel(0, 40);
    await page.waitForTimeout(600);
    await expect(page.locator(gate)).toHaveCount(1);
    expect(
      await page
        .locator(gate)
        .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42)
    ).toBe(0);
  });

  // Scenario 8: with Reduce Motion the cover goes at once, in the same
  // moment as the press, with no curtain or fade first.
  test("goes at once with Reduce Motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const goneAtOnce = await page.evaluate(() => {
      document.getElementById("boot-gate-enter")?.click();
      return !document.getElementById("boot-gate");
    });
    expect(goneAtOnce).toBe(true);
  });

  // Scenario 12 and every other size: the cover fits, since a scroll means
  // going in.
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [768, 1024],
    [1280, 800],
  ]) {
    test(`fits a ${width} × ${height} screen without scrolling`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const fits = await page
        .locator(gate)
        .evaluate((el) => el.scrollHeight <= el.clientHeight + 1);
      expect(fits).toBe(true);
    });
  }
});
