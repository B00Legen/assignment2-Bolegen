import { readFile, writeFile } from 'node:fs/promises';

const fileUrl = new URL('../../data/tasks.json', import.meta.url);

export async function getTasks() {
	let rawData;
	try {
		rawData = await readFile(fileUrl, 'utf-8');
	} catch (err) {
		if (err.code === 'ENOENT') {
			rawData = '[]';
		} else {
			throw err;
		}
	}
	const data = JSON.parse(rawData);
	return data;
}

export async function saveTasks(data) {
	await writeFile(fileUrl, JSON.stringify(data, null, 4), 'utf-8');
}

export function validateTask(data, ignore_required = false) {
	let errors = [];
	const statuses = ['todo', 'in-progress', 'done'];
	const allowedKeys = ['title', 'description', 'status', 'dueDate'];

	if (Object.keys(data).some((key) => !allowedKeys.includes(key))) {
		errors.push('unexpected extra keys found');
	}

	const hasTitle = Object.hasOwn(data, 'title');
	if (!hasTitle && !ignore_required) {
		errors.push('title is required');
	} else if (hasTitle) {
		if (typeof data.title !== 'string') {
			errors.push('title must be a string');
		} else if (data.title.length > 100) {
			errors.push('title exceeds 100 symbols');
		} else if (data.title.length === 0) {
			errors.push('title cannot be empty');
		}
	}

	const hasDescription = Object.hasOwn(data, 'description');
	if (hasDescription && typeof data.description !== 'string') {
		errors.push('description must be a string');
	}

	const hasStatus = Object.hasOwn(data, 'status');
	if (!hasStatus && !ignore_required) {
		errors.push('status is required');
	} else if (hasStatus) {
		if (typeof data.status !== 'string') {
			errors.push('status must be a string');
		} else if (!statuses.includes(data.status)) {
			errors.push('invalid status type');
		}
	}

	const hasDate = Object.hasOwn(data, 'dueDate');
	if (hasDate && typeof data.dueDate !== 'string') {
		errors.push('dueDate must be a string');
	} else if (hasDate) {
		if (data.dueDate.length !== 10) {
			errors.push('dueDate has wrong length');
		} else {
			const datePattern = /^\d{4}-\d{2}-\d{2}$/;
			if (!datePattern.test(data.dueDate)) {
				errors.push('dueDate has wrong format(YYYY-MM-DD)');
			} else {
				const [year, month, day] = data.dueDate.split('-').map(Number);
				const date = new Date(Date.UTC(year, month - 1, day));

				if (
					date.getUTCFullYear() !== year ||
					date.getUTCMonth() !== month - 1 ||
					date.getUTCDate() !== day
				) {
					errors.push('dueDate is not a valid date');
				}
			}
		}
	}

	return errors;
}
