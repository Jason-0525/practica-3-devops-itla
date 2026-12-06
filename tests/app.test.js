const request = require('supertest');
const { createApp } = require('../src/app');
const path = require('path');
const os = require('os');

describe('API de tareas', () => {
  let app;
  beforeEach(() => { app = createApp(); });


  test('PATCH permite volver a marcar una tarea como pendiente', async () => {
    await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Probar cambio de estado' });

    await request(app).patch('/api/tareas/1');
    const r = await request(app).patch('/api/tareas/1');

    expect(r.status).toBe(200);
    expect(r.body.completada).toBe(false);
  });

  test('SQLite crea la carpeta para una base de datos persistente', async () => {
    const dbPath = path.join(
      os.tmpdir(),
      `devops-itla-${Date.now()}`,
      'tareas.db'
    );

    const appConArchivo = createApp({ dbPath });
    const r = await request(appConArchivo).get('/health');

    expect(r.status).toBe(200);
    expect(r.body.estado).toBe('ok');
  });


  test('GET /health responde ok', async () => {
    const r = await request(app).get('/health');
    expect(r.status).toBe(200);
    expect(r.body.estado).toBe('ok');
  });

  test('POST /api/tareas crea una tarea', async () => {
    const r = await request(app).post('/api/tareas').send({ titulo: 'Configurar pipeline' });
    expect(r.status).toBe(201);
    expect(r.body).toMatchObject({ id: 1, titulo: 'Configurar pipeline', completada: false });
  });

  test('POST /api/tareas sin título devuelve 400', async () => {
    const r = await request(app).post('/api/tareas').send({});
    expect(r.status).toBe(400);
  });

  test('PATCH /api/tareas/:id alterna completada', async () => {
    await request(app).post('/api/tareas').send({ titulo: 'Escribir pruebas' });
    const r = await request(app).patch('/api/tareas/1');
    expect(r.body.completada).toBe(true);
  });

  test('PATCH de una tarea inexistente devuelve 404', async () => {
    const r = await request(app).patch('/api/tareas/99');
    expect(r.status).toBe(404);
  });

  test('GET /metrics cuenta solicitudes y tareas', async () => {
    await request(app).post('/api/tareas').send({ titulo: 'Medir' });
    const r = await request(app).get('/metrics');
    expect(r.body.tareas).toBe(1);
    expect(r.body.solicitudes).toBeGreaterThanOrEqual(2);
  });

  test('DELETE /api/tareas/:id elimina una tarea', async () => {
    await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Tarea para eliminar' });

    const eliminar = await request(app).delete('/api/tareas/1');

    expect(eliminar.status).toBe(200);
    expect(eliminar.body.mensaje).toBe('Tarea eliminada correctamente');

    const lista = await request(app).get('/api/tareas');
    expect(lista.body).toHaveLength(0);
  });

  test('DELETE de una tarea inexistente devuelve 404', async () => {
    const r = await request(app).delete('/api/tareas/99');

    expect(r.status).toBe(404);
    expect(r.body.error).toBe('Tarea no encontrada');
  });
});
