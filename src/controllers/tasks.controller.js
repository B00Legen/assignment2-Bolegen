import { getTasks, saveTasks } from '../models/tasks.model.js';
import crypto from 'node:crypto';

export function info(req, res, next) {
	try {
		res.status(200).json({
			name: 'Mukhammedali Bolegen',
			group: 'SE-2538',
			variant: 0,
			res_name: 'tasks',
			endpoints: [
				{
					method: 'GET',
					path: '/',
				},
				{
					method: 'GET',
					path: '/api/tasks',
				},
				{
					method: 'GET',
					path: '/api/tasks/:id',
				},
				{
					method: 'POST',
					path: '/api/tasks',
				},
				{
					method: 'PUT',
					path: '/api/tasks/:id',
				},
				{
					method: 'PATCH',
					path: '/api/tasks/:id',
				},
				{
					method: 'DELETE',
					path: '/api/tasks/:id',
				}
			]
		});
	} catch (err) {
		next(err);
	}
}

export async function getAll(req, res, next) {
	try {
		const data = await getTasks();
		res.status(200).json({
			count: data.length,
			data
		});
	} catch (err) {
		next(err);
	}
}

export async function getById(req, res, next) {
	try {
		const data = await getTasks();
		const task = data.find(task => task.id === req.params.id);

		if (!task) {
			return res.status(404).json({
				error: {
					status: 404,
					message: 'Task not found'
				}
			});
		}

		res.status(200).json({ data: task });
	} catch (err) {
		next(err);
	}
}

export async function create(req, res, next) {
	try{
		const task = {
			...req.body,
			id: crypto.randomUUID(),
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString()
		};

		let tasks = await getTasks();
		tasks.push(task);

		await saveTasks(tasks);

		return res.location(`/api/tasks/${task.id}`)
				  .status(201)
				  .json({ data: task });
	} catch (err) {
		next(err);
	}
}

export async function update(req, res, next) {
	try {
		let tasks = await getTasks();
		const index = tasks.findIndex(item => item.id === req.params.id);
		if (index === -1) {
			return res.status(404).json( {
				error: {
					status: 404,
					message: 'Task not found'
				}
			} );
		}

		const task = tasks[index];
		const updatedTask = {
			...req.body,
			id: task.id,
			createdAt: task.createdAt,
			updatedAt: new Date().toISOString()
		};

		tasks[index] = updatedTask;
		await saveTasks(tasks);
		res.status(200).json({ data: updatedTask });
	} catch (err) {
		next(err);
	}
}

export async function patch(req, res, next) {
	try {
		let tasks = await getTasks();
		const index = tasks.findIndex(item => item.id === req.params.id);
		if (index === -1) {
			return res.status(404).json( {
				error: {
					status: 404,
					message: 'Task not found'
				}
			} );
		}
		
		const task = tasks[index];
		const updatedTask = {
			...task,
			...req.body,
			id: task.id,
			createdAt: task.createdAt,
			updatedAt: new Date().toISOString()
		};

		tasks[index] = updatedTask;
		await saveTasks(tasks);
		res.status(200).json({ data: updatedTask });
	} catch (err) {
		next(err);
	}
}

export async function remove(req, res, next) {
	try {
		let tasks = await getTasks();
		const index = tasks.findIndex(item => item.id === req.params.id);
		if (index === -1) {
			return res.status(404).json( {
				error: {
					status: 404,
					message: 'Task not found'
				}
			} );
		}
		
		tasks.splice(index, 1);
		await saveTasks(tasks);
		res.status(204).send();
	} catch (err) {
		next(err);
	}
}
