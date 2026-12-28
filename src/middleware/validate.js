import { validateTask } from '../models/tasks.model.js';

export function validate(req, res, next) {
	try {
		if (req.body === undefined || req.body === null || Object.keys(req.body).length === 0) {
			return res.status(400).json({
				error: {
					status: 400,
					message: 'Validation failed, empty request',
				}
			});
		}
		const errors = validateTask(req.body);

		if (errors.length > 0) {
			return res.status(400).json({
				error: {
					status: 400,
					message: 'Validation failed',
					details: errors
				}
			});
		}

		next();
	} catch (err) {
		next(err);
	}
}

export function validatePatch(req, res, next) {
	try {
		if (req.body === undefined || req.body === null || Object.keys(req.body).length === 0) {
			return res.status(400).json({
				error: {
					status: 400,
					message: 'Validation failed, empty request',
				}
			});
		}
		const errors = validateTask(req.body, true);

		if (errors.length > 0) {
			return res.status(400).json({
				error: {
					status: 400,
					message: 'Validation failed',
					details: errors
				}
			});
		}

		next();
	} catch (err) {
		next(err);
	}
}
