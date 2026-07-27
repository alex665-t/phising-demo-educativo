const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;

const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'application/font-woff',
    '.woff2': 'application/font-woff2',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf'
};

const server = http.createServer((req, res) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    
    let filePath = '.' + req.url;
    
    // Si es la raíz, redirigir al frontend
    if (filePath === './') {
        filePath = './frontend/index.html';
    }
    
    // Si accede a /admin o /backend, mostrar el panel
    if (filePath === './admin' || filePath === './backend' || filePath === './panel') {
        filePath = './backend/index.html';
    }

    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // Archivo no encontrado
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end(`
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>404 - Not Found</title>
                        <style>
                            body { 
                                background: #0a0a0f; 
                                color: #00ff41; 
                                font-family: monospace;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                height: 100vh;
                                margin: 0;
                            }
                            .error-box {
                                text-align: center;
                                border: 2px solid #00ff41;
                                padding: 40px;
                                border-radius: 10px;
                            }
                            h1 { font-size: 72px; margin: 0; text-shadow: 0 0 20px #00ff41; }
                            p { font-size: 18px; }
                            a { color: #00ffff; }
                        </style>
                    </head>
                    <body>
                        <div class="error-box">
                            <h1>404</h1>
                            <p>Archivo no encontrado en el sistema</p>
                            <p><a href="/">Volver al inicio</a></p>
                        </div>
                    </body>
                    </html>
                `, 'utf-8');
            } else {
                // Error del servidor
                res.writeHead(500);
                res.end(`Error del servidor: ${error.code}`);
            }
        } else {
            // Archivo encontrado, enviar respuesta
            res.writeHead(200, { 
                'Content-Type': contentType,
                'X-Powered-By': 'Security-Edu-Server'
            });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════════════════════════╗
    ║         SERVIDOR DE CONCIENTIZACIÓN PHISHING               ║
    ║                    EDUCATIONAL PROJECT                       ║
    ╠════════════════════════════════════════════════════════════╣
    ║                                                            ║
    ║  🌐 Frontend: http://localhost:${PORT}                      ║
    ║  🔴 Backend:  http://localhost:${PORT}/admin                ║
    ║                                                            ║
    ║  ⚠️  USO EDUCATIVO Y ÉTICO ÚNICAMENTE                      ║
    ║                                                            ║
    ╚════════════════════════════════════════════════════════════╝
    `);
});

// Manejar cierre graceful
process.on('SIGINT', () => {
    console.log('\n\n👋 Servidor detenido. ¡Proyecto educativo finalizado!');
    process.exit(0);
});