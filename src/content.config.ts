import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const modelKey = z.string().regex(/^[\w-]+(?:\/[\w-]+)*$/);
const camera = z.object({
  angles: z.tuple([z.number(), z.number().min(0).max(180)]).optional(),
  target: z.tuple([z.number(), z.number(), z.number()]).optional(),
  wideDistance: z.number().positive().optional(),
});

const projectCollection = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './src/content/projects',
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        image: image(),
        coverModel: z
          .object({
            model: modelKey,
            camera: camera.optional(),
            animation: z.string().min(1).optional(),
          })
          .optional(),
        imageAlt: z.string().min(1).optional(),
        tags: z.array(z.string()),
        technologies: z.array(z.string()),
        githubUrl: z.string().optional(),
        videoUrl: z.string().optional(),
        videoLabel: z.string().min(1).optional(),
        sortOrder: z.number().optional(),
        status: z
          .enum(['Concept', 'In development', 'Prototype validated', 'Completed'])
          .optional(),
        featured: z
          .object({
            order: z.number().int().nonnegative(),
            outcome: z.string().min(1),
            image: image().optional(),
            alt: z.string().min(1),
          })
          .optional(),
        evidence: z
          .array(
            z.object({
              label: z.string().min(1),
              url: z.url({ protocol: /^https$/ }),
              detail: z.string().min(1),
              guide: z.boolean().optional(),
            }),
          )
          .optional(),
        caseStudy: z
          .object({
            subtitle: z.string(),
            model: modelKey.optional(),
            modelTitle: z.string().min(1).optional(),
            camera: camera.optional(),
            pairs: z.array(z.tuple([modelKey, modelKey])).min(1).optional(),
            details: z.array(z.object({
              model: modelKey,
              title: z.string().min(1),
              image: image(),
              alt: z.string().min(1),
              camera: camera.optional(),
            })).optional(),
            caption: z.string(),
            alt: z.string(),
            photos: z
              .array(z.object({ image: image(), alt: z.string().min(1) }))
              .length(2)
              .optional(),
          })
          .optional(),
        figures: z
          .array(
            z.object({
              image: image(),
              alt: z.string(),
              title: z.string(),
              model: modelKey.optional(),
              camera: camera.optional(),
              poster: z.object({
                width: z.number().positive(),
                top: z.number().min(0).max(100).optional(),
              }).optional(),
              step: z.number().int().positive(),
              caption: z.string(),
            }),
          )
          .min(1)
          .optional(),
        role: z.string().optional(),
        startDate: z.string().optional(),
        endDate: z.string().optional(),
        ownership: z.array(z.string()).optional(),
      })
      .superRefine((project, ctx) => {
        const models = new Set([
          project.caseStudy?.model,
          ...(project.caseStudy?.details ?? []).map((f) => f.model),
          ...(project.figures ?? []).map((f) => f.model),
        ]);
        project.caseStudy?.pairs?.forEach(([left, right], index) => {
          if (left === right || !models.has(left) || !models.has(right)) {
            ctx.addIssue({
              code: 'custom',
              path: ['caseStudy', 'pairs', index],
              message: 'Choose two different models from this case study or its figures.',
            });
          }
        });
        if (project.featured && !project.status) {
          ctx.addIssue({ code: 'custom', message: 'Featured projects need a status.' });
        }
        if (project.status === 'Prototype validated' && !project.evidence?.length) {
          ctx.addIssue({ code: 'custom', message: 'Identify the specific validation evidence.' });
        }
      }),
});

export const collections = {
  projects: projectCollection,
};
