import { Request, Response } from 'express';
import Block from '../models/Block.js';
import Notebook from '../models/Notebook.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import logger from '../utils/logger.js';

export const createBlock = asyncHandler(async (req: Request, res: Response) => {
  const { type, content, items, notebook_id, parent_block_id, position } = req.body;

  // Verify notebook exists
  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  // Determine position if not provided
  let blockPosition = position;
  if (blockPosition === undefined) {
    blockPosition = notebook.blocks.length;
  }

  const block = new Block({
    type,
    content,
    items,
    notebook_id,
    parent_block_id,
    position: blockPosition,
  });

  await block.save();

  // Add block to notebook
  notebook.blocks.push(block.block_id);
  await notebook.save();

  logger.info(`Block created: ${block.block_id} for notebook: ${notebook_id}`);

  res.status(201).json({
    block_id: block.block_id,
    type: block.type,
    content: block.content,
    items: block.items,
    position: block.position,
    created_at: block.created_at,
    updated_at: block.updated_at,
  });
});

export const updateBlock = asyncHandler(async (req: Request, res: Response) => {
  const { block_id } = req.params;
  const { content, items, position, parent_block_id } = req.body;

  const block = await Block.findOne({ block_id, deleted: false });

  if (!block) {
    throw new AppError('Block not found', 404);
  }

  if (content !== undefined) {
    block.content = content;
  }
  if (items !== undefined) {
    block.items = items;
  }
  if (position !== undefined) {
    block.position = position;
  }
  if (parent_block_id !== undefined) {
    block.parent_block_id = parent_block_id;
  }

  await block.save();

  logger.info(`Block updated: ${block_id}`);

  res.json({
    block_id: block.block_id,
    type: block.type,
    content: block.content,
    items: block.items,
    position: block.position,
    updated_at: block.updated_at,
  });
});

export const deleteBlock = asyncHandler(async (req: Request, res: Response) => {
  const { notebook_id, block_id } = req.params;

  const notebook = await Notebook.findOne({ notebook_id, deleted: false });

  if (!notebook) {
    throw new AppError('Notebook not found', 404);
  }

  const blockIndex = notebook.blocks.indexOf(block_id);

  if (blockIndex === -1) {
    throw new AppError('Block not found in notebook', 404);
  }

  // Remove from notebook
  notebook.blocks.splice(blockIndex, 1);
  await notebook.save();

  // Soft delete the block
  const block = await Block.findOne({ block_id });
  if (block) {
    block.deleted = true;
    await block.save();
  }

  logger.info(`Block deleted: ${block_id} from notebook: ${notebook_id}`);

  res.json({ message: 'Block deleted successfully' });
});

export const getBlockVersions = asyncHandler(async (req: Request, res: Response) => {
  const { block_id } = req.params;

  const block = await Block.findOne({ block_id, deleted: false });

  if (!block) {
    throw new AppError('Block not found', 404);
  }

  const versions = block.previous_content.map((version, index) => ({
    version_index: index,
    updated_at: version.updated_at,
    position: version.position,
    parent_block_id: version.parent_block_id,
  }));

  res.json(versions);
});

export const getBlockVersion = asyncHandler(async (req: Request, res: Response) => {
  const { block_id, version_index } = req.params;
  const versionIdx = parseInt(version_index, 10);

  const block = await Block.findOne({ block_id, deleted: false });

  if (!block) {
    throw new AppError('Block not found', 404);
  }

  if (versionIdx < 0 || versionIdx >= block.previous_content.length) {
    throw new AppError('Version not found', 404);
  }

  const version = block.previous_content[versionIdx];

  res.json({
    version_index: versionIdx,
    content: version.content,
    updated_at: version.updated_at,
    position: version.position,
    parent_block_id: version.parent_block_id,
  });
});

export const restoreBlockVersion = asyncHandler(async (req: Request, res: Response) => {
  const { block_id, version_index } = req.params;
  const versionIdx = parseInt(version_index, 10);

  const block = await Block.findOne({ block_id, deleted: false });

  if (!block) {
    throw new AppError('Block not found', 404);
  }

  if (versionIdx < 0 || versionIdx >= block.previous_content.length) {
    throw new AppError('Version not found', 404);
  }

  const version = block.previous_content[versionIdx];
  block.content = version.content;
  await block.save();

  logger.info(`Block version restored: ${block_id}, version: ${versionIdx}`);

  res.json({
    block_id: block.block_id,
    content: block.content,
    restored_from: version.updated_at,
  });
});
