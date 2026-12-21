<script lang="ts">
  import { Marked } from "$lib/pens";
  import { base } from "$app/paths";
  import {
    RESUME_LABEL,
    closingConfig,
  } from "../../../content/portfolio.config";
  import SectionHead from "$lib/components/SectionHead.svelte";
  import { mailtoWithSubject } from "$lib/contactLinks";
  import { trackEmail, trackResume } from "$lib/analytics";

  // The page's one door, at the end: email about a role, the résumé beside
  // it, and any other kind of message as a quiet link under them.
  // Analytics keeps the "about" places it had when this sat inside Who I
  // am, so the numbers stay comparable.
  const [main, ...others] = closingConfig.paths;
</script>

<section
  id="contact"
  class="section_padding section_layout"
  aria-labelledby="contact-title"
>
  <SectionHead
    number="05"
    title={closingConfig.heading}
    id="contact-title"
  />

  <div class="close">
    <div class="notes">
      <p class="lead">
        <Marked
          text={closingConfig.lead}
          phrase={closingConfig.leadMark.phrase}
          kind={closingConfig.leadMark.kind}
        />
      </p>
      <p class="body">{closingConfig.body}</p>
      <div class="actions">
        <a
          class="btn btn-ink"
          href={mailtoWithSubject(closingConfig.email, main.subject)}
          on:click={() => trackEmail("about")}
        >
          Email {main.label}
        </a>
        <a
          class="btn btn-line"
          href="{base}/{closingConfig.resume}"
          download
          on:click={() => trackResume("about")}
        >
          {RESUME_LABEL}
        </a>
      </div>
      <p class="ways">
        {closingConfig.ways}
        {#each others as path, i}
          <!-- The dot travels with the link after it, so a wrap never
               leaves it at the end of a line. -->
          <span class="way">
            {#if i > 0}<span
                class="sep"
                aria-hidden="true"
              >
                ·
              </span>{/if}
            <a
              class="link-cta"
              href={mailtoWithSubject(closingConfig.email, path.subject)}
              on:click={() => trackEmail(`about-${path.key}`)}
            >
              {path.label}
            </a>
          </span>{/each}
      </p>
      <p class="start">{closingConfig.projectStart}</p>
    </div>
  </div>
</section>

<style>
  section {
    max-width: var(--content-max);
    margin: 0 auto;
    width: 100%;
  }

  /* The close is the one centred section (DESIGN.md): the words lead, the
     door sits under them, and the drawing stays behind. */
  .close {
    position: relative;
    isolation: isolate;
    display: grid;
    justify-items: center;
    padding: var(--space-7) 0 var(--space-6);
    text-align: center;
  }

  .notes {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-5);
  }

  .lead {
    margin: 0;
    font-family: var(--font-display);
    font-size: var(--text-2xl);
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.03em;
  }

  .body {
    margin: calc(var(--space-3) * -1) 0 0;
    max-width: 44ch;
    font-size: var(--text-lg);
    line-height: 1.5;
    text-wrap: balance;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-3);
  }

  .way {
    white-space: nowrap;
  }

  .sep {
    margin: 0 0.6em;
  }

  /* One typeface in the line, like the links in it. */
  .start {
    margin: 0;
    max-width: 46ch;
    font-size: var(--text-sm);
    line-height: 1.6;
    color: var(--muted);
    text-wrap: balance;
  }

  .ways {
    margin: 0;
    max-width: 46ch;
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    line-height: 1.8;
    color: var(--muted);
  }
</style>
