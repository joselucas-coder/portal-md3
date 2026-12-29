import { and, desc, eq, ilike, ne, or, sql } from "drizzle-orm";
import { db } from "./index";
import { posts } from "./schema";

type ListPostsOptions = {
  query?: string;
  category?: string;
  tag?: string;
  limit?: number;
};

export async function getPublishedPosts(options: ListPostsOptions = {}) {
  const { query, category, tag, limit } = options;

  const conditions = [eq(posts.published, true)];

  if (category) {
    conditions.push(eq(posts.category, category));
  }

  if (tag) {
    conditions.push(
      sql`EXISTS (SELECT 1 FROM unnest(${posts.tags}) AS t WHERE lower(t) = lower(${tag}))`
    );
  }

  if (query && query.trim().length > 0) {
    const pattern = `%${query.trim()}%`;
    conditions.push(
      or(
        ilike(posts.title, pattern),
        ilike(posts.summary, pattern),
        ilike(posts.content, pattern)
      )!
    );
  }

  return db.query.posts.findMany({
    where: and(...conditions),
    with: { author: true },
    orderBy: [desc(posts.featured), desc(posts.publishedAt)],
    limit,
  });
}

export async function getPostBySlug(slug: string) {
  return db.query.posts.findFirst({
    where: and(eq(posts.slug, slug), eq(posts.published, true)),
    with: { author: true },
  });
}

export async function getRelatedPosts(currentSlug: string, limit = 3) {
  return db.query.posts.findMany({
    where: and(eq(posts.published, true), ne(posts.slug, currentSlug)),
    with: { author: true },
    orderBy: [desc(posts.publishedAt)],
    limit,
  });
}

export function formatShortDate(date: Date) {
  const sameYear = date.getFullYear() === new Date().getFullYear();

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    ...(sameYear ? {} : { year: "numeric" }),
  })
    .format(date)
    .replaceAll(".", "")
    .replace(/\s+de\s+/gi, " ")
    .toUpperCase();
}

export function formatPostMeta(date: Date, readTime: number) {
  return `${formatShortDate(date)} · ${readTime} MIN`;
}

export type PostWithAuthor = Awaited<
  ReturnType<typeof getPublishedPosts>
>[number];