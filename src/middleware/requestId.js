import crypto from 'node:crypto';

export function requestId(req, res, next) {
	req.id = crypto.randomUUID();
	res.setHeader('X-Request-Id', req.id);
	console.log(`[${req.id}] ${req.method} ${req.url}`);
	next();
}
