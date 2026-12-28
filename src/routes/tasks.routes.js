import express from 'express';
import * as tasks from '../controllers/tasks.controller.js';
import { validate, validatePatch } from '../middleware/validate.js';

const router = express.Router();

router.route('/')
	  .get(tasks.getAll)
	  .post(validate, tasks.create)
	  .all((req, res) => {
		res
			.set('Allow', 'GET, POST')
			.status(405)
			.json({ error: 'Method Not Allowed' });
		});
router.route('/:id')
	  .get(tasks.getById)
	  .put(validate, tasks.update)
	  .patch(validatePatch, tasks.patch)
	  .delete(tasks.remove)
	  .all((req, res) => {
		res
			.set('Allow', 'GET, PUT, PATCH, DELETE')
			.status(405)
			.json({ error: 'Method Not Allowed' });
		});

export default router;
