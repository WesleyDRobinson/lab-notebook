import { Router } from 'express';
import * as notebookController from '../controllers/notebook.controller.js';
import { validate } from '../middleware/validate.js';
import * as validators from '../validators/notebook.validator.js';

const router = Router();

// Get all notebooks for a user
router.get(
  '/:user_id/notebooks',
  validate(validators.getUserNotebooksSchema),
  notebookController.getUserNotebooks
);

export default router;
