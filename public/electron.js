const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');
const mongoose = require('mongoose');

// 1. Definir como se ve una tarea en la base de datos
const tareaSchema = new mongoose.Schema({
  titulo: String,
  completada: Boolean
});

const Tarea = mongoose.model('Tarea', tareaSchema);

let ventana;

// 2. Conectar a MongoDB local
async function conectarDB() {
  await mongoose.connect('mongodb://localhost:27017/mi_app');
  console.log('MongoDB conectado');
}

// 3. Crear la ventana de la aplicacion
function crearVentana() {
  ventana = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, '../src/preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const url = isDev
    ? 'http://localhost:3000'
    : `file://${path.join(__dirname, '../build/index.html')}`;

  ventana.loadURL(url);
}

// 4. Cuando Electron esta listo: conectar y abrir ventana
app.on('ready', async () => {
  await conectarDB();
  crearVentana();
});

// 5. Handler: guardar una tarea nueva
ipcMain.handle('crear-tarea', async (evento, titulo) => {
  const tarea = await Tarea.create({ titulo, completada: false });
  return tarea;
});

// 6. Handler: devolver todas las tareas
ipcMain.handle('listar-tareas', async () => {
  const tareas = await Tarea.find();
  return tareas;
});

// 7. Cerrar la app cuando se cierran las ventanas
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});