export const errorHandler = (error, req, res, next) => {
console.error(error);
const status = error.status || 500;
const message = status < 500 ? error.message : 'Error interno del servidor';
res.status(status).json({ status: 'error', message });
};