import { z } from 'zod';

export const createNotebookSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(500).trim(),
    user_id: z.string().min(1),
  }),
});

export const updateNotebookSchema = z.object({
  params: z.object({
    notebook_id: z.string(),
  }),
  body: z.object({
    title: z.string().min(1).max(500).trim().optional(),
  }),
});

export const getNotebookSchema = z.object({
  params: z.object({
    notebook_id: z.string(),
  }),
});

export const deleteNotebookSchema = z.object({
  params: z.object({
    notebook_id: z.string(),
  }),
});

export const getUserNotebooksSchema = z.object({
  params: z.object({
    user_id: z.string(),
  }),
});

export const reorderBlocksSchema = z.object({
  params: z.object({
    notebook_id: z.string(),
  }),
  body: z.object({
    ordered_block_ids: z.array(z.string()),
  }),
});

export const getNotebookVersionsSchema = z.object({
  params: z.object({
    notebook_id: z.string(),
  }),
});

export const getNotebookVersionSchema = z.object({
  params: z.object({
    notebook_id: z.string(),
    version_index: z.string().transform((val) => parseInt(val, 10)),
  }),
});

export const restoreNotebookVersionSchema = z.object({
  params: z.object({
    notebook_id: z.string(),
    version_index: z.string().transform((val) => parseInt(val, 10)),
  }),
});

export type CreateNotebookInput = z.infer<typeof createNotebookSchema>;
export type UpdateNotebookInput = z.infer<typeof updateNotebookSchema>;
export type GetNotebookInput = z.infer<typeof getNotebookSchema>;
export type DeleteNotebookInput = z.infer<typeof deleteNotebookSchema>;
export type GetUserNotebooksInput = z.infer<typeof getUserNotebooksSchema>;
export type ReorderBlocksInput = z.infer<typeof reorderBlocksSchema>;
export type GetNotebookVersionsInput = z.infer<typeof getNotebookVersionsSchema>;
export type GetNotebookVersionInput = z.infer<typeof getNotebookVersionSchema>;
export type RestoreNotebookVersionInput = z.infer<typeof restoreNotebookVersionSchema>;
