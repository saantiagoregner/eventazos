import app from './app.js';
import { config } from './config/config.js';
app.listen(config.port, (error) => {
if (error) {
    console.error('No se pudo iniciar el servidor:', error.message);
    process.exit(1);
}
console.log(`Servidor escuchando en http://localhost:${config.port}`);
});