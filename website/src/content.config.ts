import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
/** Validate generated lesson frontmatter using Starlight's native loader and schema. */
export const collections = { docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }) };
