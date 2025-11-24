import { Router } from 'express';
import * as notebookController from '../controllers/notebook.controller.js';
import { validate } from '../middleware/validate.js';
import * as validators from '../validators/notebook.validator.js';

const router = Router();

// Create a notebook
router.post(
  '/',
  validate(validators.createNotebookSchema),
  notebookController.createNotebook
);

// Get a notebook (without full block data)
router.get(
  '/:notebook_id',
  validate(validators.getNotebookSchema),
  notebookController.getNotebook
);

// Get a notebook with full block data
router.get(
  '/:notebook_id/full',
  validate(validators.getNotebookSchema),
  notebookController.getNotebookFull
);

// Update a notebook
router.put(
  '/:notebook_id',
  validate(validators.updateNotebookSchema),
  notebookController.updateNotebook
);

// Delete a notebook
router.delete(
  '/:notebook_id',
  validate(validators.deleteNotebookSchema),
  notebookController.deleteNotebook
);

// Reorder blocks in a notebook
router.put(
  '/:notebook_id/blocks/reorder',
  validate(validators.reorderBlocksSchema),
  notebookController.reorderBlocks
);

// Get notebook version history
router.get(
  '/:notebook_id/versions',
  validate(validators.getNotebookVersionsSchema),
  notebookController.getNotebookVersions
);

// Get a specific notebook version
router.get(
  '/:notebook_id/versions/:version_index',
  validate(validators.getNotebookVersionSchema),
  notebookController.getNotebookVersion
);

// Restore a notebook version
router.post(
  '/:notebook_id/versions/:version_index/restore',
  validate(validators.restoreNotebookVersionSchema),
  notebookController.restoreNotebookVersion
);

export default router;
