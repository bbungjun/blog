import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, "content");

export type CollectionName = "notes" | "blog" | "portfolio";

type Frontmatter = {
  title: string;
  slug: string;
  publishedAt: string;
  summary: string;
  tags?: string[];
  category?: string;
  draft?: boolean;
  videoUrl?: string;
  role?: string;
  period?: string;
  techStack?: string[];
  links?: Record<string, string>;
};

export type ContentItem = Frontmatter & {
  content: string;
  source: "local" | "notion";
};

export type ContentMutationInput = {
  title: string;
  slug?: string;
  publishedAt?: string;
  summary: string;
  tags?: string[];
  category?: string;
  draft?: boolean;
  content: string;
  videoUrl?: string;
};

function getCollectionDirs(collection: CollectionName) {
  const preferredPath = path.join(CONTENT_ROOT, collection);
  return [preferredPath];
}

function getWritableCollectionDir(collection: CollectionName) {
  return path.join(CONTENT_ROOT, collection);
}

function parseMarkdownFile(filePath: string): ContentItem {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  const fm = data as Frontmatter;
  return {
    title: fm.title,
    slug: fm.slug,
    publishedAt: fm.publishedAt,
    summary: fm.summary,
    tags: fm.tags || [],
    category: fm.category || "general",
    draft: fm.draft || false,
    videoUrl: fm.videoUrl,
    role: fm.role,
    period: fm.period,
    techStack: fm.techStack || [],
    links: fm.links || {},
    content,
    source: "local",
  };
}

function toKebabCase(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function ensureUniqueSlug(collection: CollectionName, slug: string, currentSlug?: string) {
  const baseSlug = toKebabCase(slug) || `post-${Date.now()}`;
  const items = getCollection(collection);
  const used = new Set(items.map((item) => item.slug).filter((itemSlug) => itemSlug !== currentSlug));

  if (!used.has(baseSlug)) {
    return baseSlug;
  }

  let index = 2;
  let candidate = `${baseSlug}-${index}`;
  while (used.has(candidate)) {
    index += 1;
    candidate = `${baseSlug}-${index}`;
  }

  return candidate;
}

function toFrontmatter(item: ContentMutationInput & { slug: string }) {
  return {
    title: item.title,
    slug: item.slug,
    publishedAt: item.publishedAt || new Date().toISOString().slice(0, 10),
    summary: item.summary,
    category: item.category || "general",
    tags: item.tags || [],
    draft: item.draft || false,
    ...(item.videoUrl ? { videoUrl: item.videoUrl } : {}),
  };
}

export function getCollection(collection: CollectionName): ContentItem[] {
  const basePaths = getCollectionDirs(collection);

  if (basePaths.length === 0) {
    return [];
  }

  return basePaths
    .flatMap((basePath) => fs.readdirSync(basePath).filter((file) => file.endsWith(".md")).map((file) => parseMarkdownFile(path.join(basePath, file))))
    .filter((item) => !item.draft)
    .filter((item, index, array) => array.findIndex((candidate) => candidate.slug === item.slug) === index)
    .sort((a, b) => Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt)));
}

export function getAllCollectionItems(collection: CollectionName): ContentItem[] {
  const basePaths = getCollectionDirs(collection);

  if (basePaths.length === 0) {
    return [];
  }

  return basePaths
    .flatMap((basePath) => fs.readdirSync(basePath).filter((file) => file.endsWith(".md")).map((file) => parseMarkdownFile(path.join(basePath, file))))
    .filter((item, index, array) => array.findIndex((candidate) => candidate.slug === item.slug) === index)
    .sort((a, b) => Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt)));
}

export function getResumeMarkdown(): string {
  const profilePath = path.join(CONTENT_ROOT, "resume", "profile.md");
  if (!fs.existsSync(profilePath)) {
    return "# Resume\n\n이력서 콘텐츠를 추가해 주세요.";
  }

  const raw = fs.readFileSync(profilePath, "utf8");
  const { content } = matter(raw);
  return content;
}

export function getNotionCache(collection: "notes"): ContentItem[] {
  const cachePath = path.join(CONTENT_ROOT, "notion-cache", `${collection}.json`);
  if (!fs.existsSync(cachePath)) {
    return [];
  }

  const parsed = JSON.parse(fs.readFileSync(cachePath, "utf8")) as ContentItem[];
  return parsed;
}

export function getMergedNotes(): ContentItem[] {
  const local = getCollection("notes");
  const notion = getNotionCache("notes");

  const map = new Map<string, ContentItem>();
  for (const item of [...notion, ...local]) {
    map.set(item.slug, item);
  }

  return [...map.values()].sort(
    (a, b) => Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt))
  );
}

export function findBySlug(collection: CollectionName, slug: string) {
  const items = collection === "notes" ? getMergedNotes() : getAllCollectionItems(collection);
  return items.find((item) => item.slug === slug);
}

export function getAllTags(items: ContentItem[]) {
  return [...new Set(items.flatMap((item) => item.tags || []))].sort((a, b) => a.localeCompare(b));
}

export function getAllCategories(items: ContentItem[]) {
  return [...new Set(items.map((item) => item.category).filter(Boolean) as string[])].sort((a, b) =>
    a.localeCompare(b)
  );
}

export function getAllTechStacks(items: ContentItem[]) {
  return [...new Set(items.flatMap((item) => item.techStack || []))].sort((a, b) => a.localeCompare(b));
}

export function filterContent(
  items: ContentItem[],
  query?: string,
  tag?: string,
  tech?: string,
  category?: string
) {
  const normalizedQuery = query?.trim().toLowerCase();

  return items.filter((item) => {
    const matchesQuery =
      !normalizedQuery ||
      [item.title, item.summary, item.content, item.category]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    const matchesTag = !tag || tag === "all" || (item.tags || []).includes(tag);
    const matchesTech = !tech || tech === "all" || (item.techStack || []).includes(tech);
    const matchesCategory = !category || category === "all" || item.category === category;

    return matchesQuery && matchesTag && matchesTech && matchesCategory;
  });
}

export function getRelatedContent(
  collection: CollectionName,
  slug: string,
  tags: string[],
  limit = 3
) {
  const items = collection === "notes" ? getMergedNotes() : getCollection(collection);

  return items
    .filter((item) => item.slug !== slug)
    .map((item) => ({
      item,
      score: (item.tags || []).filter((tag) => tags.includes(tag)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || Number(new Date(b.item.publishedAt)) - Number(new Date(a.item.publishedAt))
    )
    .slice(0, limit)
    .map(({ item }) => item);
}

export async function upsertContentItem(
  collection: CollectionName,
  input: ContentMutationInput,
  currentSlug?: string
) {
  const dir = getWritableCollectionDir(collection);
  const nextSlug = ensureUniqueSlug(collection, input.slug || input.title, currentSlug);

  await fsp.mkdir(dir, { recursive: true });

  const filePath = path.join(dir, `${nextSlug}.md`);
  const payload = matter.stringify(input.content, toFrontmatter({ ...input, slug: nextSlug }));
  await fsp.writeFile(filePath, payload, "utf8");

  if (currentSlug && currentSlug !== nextSlug) {
    const legacyPath = path.join(dir, `${currentSlug}.md`);
    if (fs.existsSync(legacyPath)) {
      await fsp.unlink(legacyPath);
    }
  }

  return findBySlug(collection, nextSlug);
}

export async function deleteContentItem(collection: CollectionName, slug: string) {
  const dir = getWritableCollectionDir(collection);
  const filePath = path.join(dir, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return false;
  }

  await fsp.unlink(filePath);
  return true;
}

export function buildContentPayload(item: ContentItem) {
  return {
    title: item.title,
    slug: item.slug,
    publishedAt: item.publishedAt,
    summary: item.summary,
    tags: item.tags || [],
    category: item.category || "general",
    draft: item.draft || false,
    content: item.content,
    videoUrl: item.videoUrl || "",
  };
}
