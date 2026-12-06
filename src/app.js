
const express = require('express');
const path = require('path');
const { createDatabase } = require('./database');

function createApp(options = {}) {
  const app = express();

  const dbPath = options.dbPath ||
    process.env.DB_PATH ||
    (process.env.NODE_ENV === 'test'
      ? ':memory:'
      : path.join(__dirname, '..', 'data', 'tareas.db'));

  const db = createDatabase(dbPath);

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  const metricas = {
    solicitudes: 0,
    errores: 0,
    inicio: Date.now()
  };

  app.use((req, res, next) => {
    metricas.solicitudes++;
    const t0 = Date.now();

    res.on('finish', () => {
      if (res.statusCode >= 500) metricas.errores++;

      if (process.env.NODE_ENV !== 'test') {
        console.log(JSON.stringify({
          nivel: 'info',
          metodo: req.method,
          ruta: req.path,
          estado: res.statusCode,
          ms: Date.now() - t0
        }));
      }
    });

    next();
  });

  app.get('/health', (req, res) => {
    res.json({ estado: 'ok' });
  });

  app.get('/metrics', (req, res) => {
    const resultado = db.prepare(
      'SELECT COUNT(*) AS total FROM tareas'
    ).get();

    const alertas = [];

    if (metricas.errores > 0) {
      alertas.push({
        nivel: 'critico',
        mensaje: 'Se han detectado errores en la aplicación'
     });
    }

    res.json({
      solicitudes: metricas.solicitudes,
      errores: metricas.errores,
      tareas: resultado.total,
      segundosActivo: Math.round(
        (Date.now() - metricas.inicio) / 1000
      ),
      alertas
    });
  });


  app.get('/api/tareas', (req, res) => {
    const tareas = db.prepare(
      'SELECT id, titulo, completada FROM tareas ORDER BY id'
    ).all().map(tarea => ({
      ...tarea,
      completada: Boolean(tarea.completada)
    }));

    res.json(tareas);
  });

  app.post('/api/tareas', (req, res) => {
    const titulo =
      req.body && typeof req.body.titulo === 'string'
        ? req.body.titulo.trim()
        : '';

    if (!titulo) {
      return res.status(400).json({
        error: 'El título es obligatorio'
      });
    }

    const resultado = db.prepare(
      'INSERT INTO tareas (titulo) VALUES (?)'
    ).run(titulo);

    res.status(201).json({
      id: Number(resultado.lastInsertRowid),
      titulo,
      completada: false
    });
  });

  app.patch('/api/tareas/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarea = db.prepare(
      'SELECT id, titulo, completada FROM tareas WHERE id = ?'
    ).get(id);

    if (!tarea) {
      return res.status(404).json({
        error: 'Tarea no encontrada'
      });
    }

    const nuevoEstado = tarea.completada ? 0 : 1;

    db.prepare(
      'UPDATE tareas SET completada = ? WHERE id = ?'
    ).run(nuevoEstado, id);

    res.json({
      id: tarea.id,
      titulo: tarea.titulo,
      completada: Boolean(nuevoEstado)
    });
  });

  app.delete('/api/tareas/:id', (req, res) => {
    const id = Number(req.params.id);

    const tarea = db.prepare(
      'SELECT id, titulo, completada FROM tareas WHERE id = ?'
    ).get(id);

    if (!tarea) {
      return res.status(404).json({
        error: 'Tarea no encontrada'
      });
    }

    db.prepare('DELETE FROM tareas WHERE id = ?').run(id);

    res.json({
      mensaje: 'Tarea eliminada correctamente',
      tarea: {
        ...tarea,
        completada: Boolean(tarea.completada)
      }
    });
  });

  return app;
}

module.exports = { createApp };
