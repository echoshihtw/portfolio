import { error } from "@sveltejs/kit";
import type { Component } from "svelte";
import type { PageLoad } from "./$types";
import { publishedPosts, type PostMeta } from "$lib/posts";

export const prerender = true;

const modules = import.meta.glob("/src/posts/*.md");

// Drafts are left out of the prerender, so they never exist in production.
// The dev server still renders them, which is how an unpublished post is
// previewed.
export function entries() {
  return publishedPosts.map(({ slug }) => ({ slug }));
}

export const load: PageLoad = async ({ params }) => {
  const path = `/src/posts/${params.slug}.md`;
  const importPost = modules[path];
  if (!importPost) {
    throw error(404, "Post not found");
  }

  const post = (await importPost()) as {
    default: Component;
    metadata: PostMeta;
  };

  return {
    slug: params.slug,
    content: post.default,
    meta: post.metadata,
  };
};
