import express from 'express';
import * as tasks from '../controllers/tasks.controller.js';

const router = express.Router();

router.get('/', tasks.list);
router.get('/:id', tasks.getById);
router.post('/', validate, tasks.create);
router.put('/:id', validate, tasks.update);
router.patch('/:id', validatePatch, tasks.patch);
router.delete('/:id', tasks.delete);

export default router;
