export type PostMeta = {
  title: string;
  seoTitle?: string;
  date: string;
  excerpt: string;
  // Saving in the CMS commits and deploys, so a post needs a way to exist in
  // the repo without being published. Absent means published.
  draft?: boolean;
};

const metas = import.meta.glob<{ metadata: PostMeta }>("/src/posts/*.md", {
  eager: true,
});

export function slugOf(path: string): string {
  return path.replace("/src/posts/", "").replace(".md", "");
}

// The one list of published posts, newest first, for the blog index and the
// feed alike. Posts from the same day fall back to their title, so the order
// never changes between builds.
export const publishedPosts = Object.entries(metas)
  .filter(([, mod]) => !mod.metadata.draft)
  .map(([path, mod]) => ({ slug: slugOf(path), ...mod.metadata }))
  .sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title)
  );
