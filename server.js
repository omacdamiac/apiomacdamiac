const fs = require('fs');
const path = require('path');

const data = require("./db.js");

const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router(data);
const middlewares = jsonServer.defaults();
const port = process.env.PORT || 3000;

// Ruta del archivo db.json
const dbPath = path.join(__dirname, './data/form.json');

// Función para leer la base de datos
function leerDB() {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
}

// Función para guardar en la base de datos
function guardarDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
}

server.use(jsonServer.bodyParser);
server.use(middlewares);

// CORS personalizado (opcional)
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  next();
});

// Logging de requests
server.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body || '');
  next();
});

// ========================================
// POST: Crear usuario con validación Y PERSISTENCIA
// ========================================
server.post("/api/contact", (req, res) => {
  const { nombre, email, mensaje } = req.body;
  
  // Leer datos actuales
  const db = leerDB();
  
  // Validaciones
  if (!nombre || !email) {
    return res.status(400).json({ 
      error: "Nombre y email son requeridos" 
    });
  }

    if (!mensaje) {
    return res.status(400).json({ 
      error: "Mensaje son requeridos" 
    });
  }
  
  // if (edad && (edad < 0 || edad > 150)) {
  //   return res.status(400).json({ 
  //     error: "Edad inválida" 
  //   });
  // }
  
  // Verificar email duplicado
  const emailExiste = db.find(u => u.email === email);
  if (emailExiste) {
    return res.status(409).json({ 
      error: "El email ya está registrado" 
    });
  }
  
  // Crear usuario
  const nuevoUsuario = {
    id: db.length > 0 
      ? Math.max(...db.map(u => u.id)) + 1 
      : 1,
    nombre,
    email,
    mensaje,
    // edad: edad || null,
    createdAt: new Date().toISOString()
  };
  
  // Agregar a la base de datos
  db.push(nuevoUsuario);
  
  // GUARDAR en archivo JSON
  guardarDB(db);
  
  console.log('✅ Usuario guardado');
  
  res.status(201).json({
    mensaje: "Usuario creado exitosamente",
    usuario: nuevoUsuario
  });
});


// ========================================
// Middleware para agregar timestamps automáticos
// ========================================
server.use((req, res, next) => {
  if (req.method === 'POST') {
    req.body.createdAt = new Date().toISOString();
  }
  if (req.method === 'PUT' || req.method === 'PATCH') {
    req.body.updatedAt = new Date().toISOString();
  }
  next();
});







server.use(router);

server.listen(port);
