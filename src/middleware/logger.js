export function logger(req, res, next) {
	const start = Date.now();
	res.on("finish", () => {
		console.log(`[${Date.now()}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${req.statusCode} ${Date.now() - start}ms`);
	});
	next();
}
