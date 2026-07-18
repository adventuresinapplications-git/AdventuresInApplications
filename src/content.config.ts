import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const apps = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/apps" }),
  schema: z.object({
    name: z.string(),
    codename: z.string().optional(),
    tagline: z.string(),
    status: z.enum(["shipped", "building", "roadmap", "media"]),
    category: z.string(),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    order: z.number().default(100),
    accent: z.string().default("#7c5cff"),
    stack: z.array(z.string()).default([]),
  }),
});

export const collections = { apps };
