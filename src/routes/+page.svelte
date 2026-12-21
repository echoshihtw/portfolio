<script>
  import { AUTHOR_JOB_TITLE, AUTHOR_NAME } from "$lib/seo";
  import Main from "$lib/components/Main.svelte";
  import Seo from "$lib/components/Seo.svelte";
</script>

<Seo
  title="{AUTHOR_NAME} · {AUTHOR_JOB_TITLE}"
  description="Product engineer in Taipei, remote. Project platforms, applicant tracking and client histories: the software a business actually runs on. React, TypeScript, Supabase and Postgres."
  path="/"
/>

<Main />
