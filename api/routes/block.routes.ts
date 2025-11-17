import { Router } from 'express';
import * as blockController from '../controllers/block.controller.js';
import { validate } from '../middleware/validate.js';
import * as validators from '../validators/block.validator.js';

const router = Router();

// Create a block
router.post(
  '/',
  validate(validators.createBlockSchema),
  blockController.createBlock
);

// Update a block
router.put(
  '/:block_id',
  validate(validators.updateBlockSchema),
  blockController.updateBlock
);

// Get block version history
router.get(
  '/:block_id/versions',
  validate(validators.getBlockVersionsSchema),
  blockController.getBlockVersions
);

// Get a specific block version
router.get(
  '/:block_id/versions/:version_index',
  validate(validators.getBlockVersionSchema),
  blockController.getBlockVersion
);

// Restore a block version
router.post(
  '/:block_id/versions/:version_index/restore',
  validate(validators.restoreBlockVersionSchema),
  blockController.restoreBlockVersion
);

export default router;
