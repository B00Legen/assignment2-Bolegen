import express from 'express';
import { requestId } from './middleware/requestId.js';
import { logger } from './middleware/logger.js';
import tasksRouter from './routes/tasks.routes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { info } from './controllers/tasks.controller.js';

const app = express();

// Middleware
app.use(requestId);
app.use(logger);
app.use(express.json());

// Router
app.use('/api/tasks', tasksRouter);
app.route('/')
   .get(info)
   .all((req, res) => {
	res
		.set('Allow', 'GET')
		.status(405)
		.json({ error: 'Method Not Allowed' });
	});

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
