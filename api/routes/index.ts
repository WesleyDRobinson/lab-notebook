import { Router, Request, Response } from 'express';
import notebookRoutes from './notebook.routes.js';
import blockRoutes from './block.routes.js';
import userRoutes from './user.routes.js';
import * as blockController from '../controllers/block.controller.js';
import { validate } from '../middleware/validate.js';
import * as validators from '../validators/block.validator.js';

const router = Router();

// Health check endpoint
router.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
router.use('/notebooks', notebookRoutes);
router.use('/blocks', blockRoutes);
router.use('/users', userRoutes);

// Delete block (nested under notebooks)
router.delete(
  '/notebooks/:notebook_id/blocks/:block_id',
  validate(validators.deleteBlockSchema),
  blockController.deleteBlock
);

export default router;
