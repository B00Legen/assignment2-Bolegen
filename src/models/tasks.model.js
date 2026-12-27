import { readFile, writeFile } from 'node:fs/promises';

const fileUrl = new URL('../../data/tasks.json', import.meta.url);

export async function getTasks() {
	const rawData;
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
	await writeFile(fileUrl, data);
}

export function validateTask(data, ignore_required = false) {
	const errors = [];
	const statuses = ['todo', 'in-progress', 'done'];

	if (!data.title && !ignore_required) {
		errors.push('title is required');
	} else if (typeof data.title !== 'string') {
		errors.push('title must be a string');
	} else if (data.title.length > 100) {
		errors.push('title exceeds 100 symbols');
	} else if (data.title.length === 0) {
		errors.push('title cannot be empty');
	}

	if (data.description && typeof data.description !== 'string') {
		errors.push('description must be a string');
	}

	if (!data.status && !ignore_required) {
		errors.push('status is required');
	} else if (typeof data.status !== 'string') {
		errors.push('status must be a string');
	} else if (!statuses.includes(data.status)) {
		errors.push('invalid status type');
	}

	if (data.dueDate) {
		if (typeof data.dueDate !== 'string') {
			errors.push('dueDate must be a string');
		} else if (data.dueDate.length !== 10) {
			errors.push('dueDate has wrong length');
		} else {
			const datePattern = new RegExp('\d{4}-\d{2}-\d{2}');
			if (!datePattern.test(data.dueDate)) {
				errors.push('dueDate has wrong format(YYYY-MM-DD)');
			} else {
				const year = Number(data.dueDate.slice(0, 4));
				const month = Number(data.dueDate.slice(5, 7));
				const day = Number(data.dueDate.slice(8, 10));
				const maxDay = new Date(year, month, 0).getDate();

				if (month > 12 || month === 0) {
					errors.push('dueDate has invalid month');
				}
				if (day > maxDay || day === 0) {
					errors.push('dueDate has invalid day');
				}
			}
		}
	}

	return errors;
}
