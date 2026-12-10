const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());
app.use(express.static('public'));


const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'prueba_terceros'
});


app.post('/api/terceros', async (req, res) => {
  try {
    const t = req.body;
    const [r] = await db.query(
      `INSERT INTO terceros (tipo_persona, nombres, apellidos, razon_social,
        tipo_identificacion, identificacion, telefono, correo, direccion, estado)
       VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [t.tipo_persona, t.nombres, t.apellidos, t.razon_social, t.tipo_identificacion,
       t.identificacion, t.telefono, t.correo, t.direccion, t.estado]);
    res.json({ id: r.insertId });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});


app.get('/api/terceros', async (req, res) => {
  const filtro = req.query.identificacion;
  const sql = 'SELECT * FROM terceros' + (filtro ? ' WHERE identificacion = ?' : '');
  const [rows] = await db.query(sql, filtro ? [filtro] : []);
  res.json(rows);
});


app.patch('/api/terceros/:id/estado', async (req, res) => {
  await db.query(
    "UPDATE terceros SET estado = IF(estado = 'ACTIVO', 'INACTIVO', 'ACTIVO') WHERE id = ?",
    [req.params.id]);
  res.json({ ok: true });
});


app.post('/api/terceros/:id/sedes', async (req, res) => {
  const s = req.body;
  await db.query(
    'INSERT INTO sedes (tercero_id, nombre_sede, direccion, telefono, estado) VALUES (?,?,?,?,?)',
    [req.params.id, s.nombre_sede, s.direccion, s.telefono, s.estado]);
  res.json({ ok: true });
});


app.get('/api/terceros/:id/sedes', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM sedes WHERE tercero_id = ?', [req.params.id]);
  res.json(rows);
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));