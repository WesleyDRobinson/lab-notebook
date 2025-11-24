import { z } from 'zod';

const blockTypeEnum = z.enum(['paragraph', 'list', 'checklist', 'chemical']);

export const createBlockSchema = z.object({
  body: z.object({
    type: blockTypeEnum,
    content: z.any(),
    items: z.array(z.any()).optional(),
    notebook_id: z.string(),
    parent_block_id: z.string().optional(),
    position: z.number().int().min(0).optional(),
  }),
});

export const updateBlockSchema = z.object({
  params: z.object({
    block_id: z.string(),
  }),
  body: z.object({
    content: z.any().optional(),
    items: z.array(z.any()).optional(),
    position: z.number().int().min(0).optional(),
    parent_block_id: z.string().optional(),
  }),
});

export const deleteBlockSchema = z.object({
  params: z.object({
    notebook_id: z.string(),
    block_id: z.string(),
  }),
});

export const getBlockVersionsSchema = z.object({
  params: z.object({
    block_id: z.string(),
  }),
});

export const getBlockVersionSchema = z.object({
  params: z.object({
    block_id: z.string(),
    version_index: z.string().transform((val) => parseInt(val, 10)),
  }),
});

export const restoreBlockVersionSchema = z.object({
  params: z.object({
    block_id: z.string(),
    version_index: z.string().transform((val) => parseInt(val, 10)),
  }),
});

export type CreateBlockInput = z.infer<typeof createBlockSchema>;
export type UpdateBlockInput = z.infer<typeof updateBlockSchema>;
export type DeleteBlockInput = z.infer<typeof deleteBlockSchema>;
export type GetBlockVersionsInput = z.infer<typeof getBlockVersionsSchema>;
export type GetBlockVersionInput = z.infer<typeof getBlockVersionSchema>;
export type RestoreBlockVersionInput = z.infer<typeof restoreBlockVersionSchema>;
