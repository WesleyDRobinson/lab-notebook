import { Request, Response } from 'express';
import Notebook from '../models/Notebook.js';
import Block from '../models/Block.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import logger from '../utils/logger.js';

export const createNotebook = asyncHandler(async (req: Request, res: Response) => {
  const { title, user_id } = req.body;

  const notebook = new Notebook({
    title,
    user_id,
    blocks: [],
  });

  await notebook.save();

  logger.info(`Notebook created: ${notebook.notebook_id}`);

  res.status(201).json({
    notebook_id: notebook.notebook_id,
    title: notebook.title,
    user_id: notebook.user_id,
    blocks: notebook.blocks,
    created_at: notebook.created_at,
    updated_at: notebook.updated_at,
  });
});

export const getNotebook = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id } = req.params;

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  res.json({
    notebook_id: notebook.notebook_id,
    title: notebook.title,
    user_id: notebook.user_id,
    blocks: notebook.blocks,
    created_at: notebook.created_at,
    updated_at: notebook.updated_at,
  });
});

export const getNotebookFull = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id } = req.params;

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  const blocks = await Block.find({
    block_id: { $in: notebook.blocks },
    deleted: false,
  }).sort({ position: 1 });

  res.json({
    notebook_id: notebook.notebook_id,
    title: notebook.title,
    user_id: notebook.user_id,
    blocks: blocks.map((block) => ({
      block_id: block.block_id,
      type: block.type,
      content: block.content,
      items: block.items,
      position: block.position,
      parent_block_id: block.parent_block_id,
      created_at: block.created_at,
      updated_at: block.updated_at,
    })),
    created_at: notebook.created_at,
    updated_at: notebook.updated_at,
  });
});

export const updateNotebook = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id } = req.params;
  const { title } = req.body;

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  if (title !== undefined) {
    notebook.title = title;
  }

  await notebook.save();

  logger.info(`Notebook updated: ${notebook_id}`);

  res.json({
    notebook_id: notebook.notebook_id,
    title: notebook.title,
    updated_at: notebook.updated_at,
  });
});

export const deleteNotebook = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id } = req.params;

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  // Soft delete
  notebook.deleted = true;
  await notebook.save();

  // Also soft delete all blocks in the notebook
  await Block.updateMany(
    { block_id: { $in: notebook.blocks } },
    { $set: { deleted: true } }
  );

  logger.info(`Notebook deleted: ${notebook_id}`);

  res.json({ message: 'Notebook deleted successfully' });
});

export const getUserNotebooks = asyncHandler(async (req: Request, res: Response) => {
  const { user_id } = req.params;

  const notebooks = await Notebook.find({ user_id, deleted: false })
    .select('notebook_id title created_at updated_at')
    .sort({ updated_at: -1 });

  res.json(notebooks);
});

export const reorderBlocks = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id } = req.params;
  const { ordered_block_ids } = req.body;

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  // Validate that all block IDs belong to this notebook
  const validBlocks = new Set(notebook.blocks);
  const invalidBlocks = ordered_block_ids.filter((id: string) => !validBlocks.has(id));

  if (invalidBlocks.length > 0) {
    throw new AppError('Some block IDs do not belong to this notebook', 400);
  }

  notebook.blocks = ordered_block_ids;
  await notebook.save();

  // Update position in individual blocks
  await Promise.all(
    ordered_block_ids.map((block_id: string, index: number) =>
      Block.updateOne({ block_id }, { $set: { position: index } })
    )
  );

  logger.info(`Blocks reordered for notebook: ${notebook_id}`);

  res.json({ message: 'Blocks reordered successfully' });
});

export const getNotebookVersions = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id } = req.params;

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  const versions = notebook.previous_blocks.map((version, index) => ({
    version_index: index,
    updated_at: version.updated_at,
    action: version.action,
    user_id: version.user_id,
    block_count: version.blocks.length,
  }));

  res.json(versions);
});

export const getNotebookVersion = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id, version_index } = req.params;
  const versionIdx = parseInt(version_index, 10);

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  if (versionIdx < 0 || versionIdx >= notebook.previous_blocks.length) {
    throw new AppError('Version not found', 404);
  }

  const version = notebook.previous_blocks[versionIdx];

  res.json({
    version_index: versionIdx,
    blocks: version.blocks,
    updated_at: version.updated_at,
    action: version.action,
    user_id: version.user_id,
  });
});

export const restoreNotebookVersion = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id, version_index } = req.params;
  const versionIdx = parseInt(version_index, 10);

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  if (versionIdx < 0 || versionIdx >= notebook.previous_blocks.length) {
    throw new AppError('Version not found', 404);
  }

  const version = notebook.previous_blocks[versionIdx];
  notebook.blocks = [...version.blocks];
  await notebook.save();

  logger.info(`Notebook version restored: ${notebook_id}, version: ${versionIdx}`);

  res.json({
    notebook_id: notebook.notebook_id,
    blocks: notebook.blocks,
    restored_from: version.updated_at,
  });
});
