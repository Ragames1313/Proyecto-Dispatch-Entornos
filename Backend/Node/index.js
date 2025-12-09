const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
app.use(express.json());

// Conexión a SQLite
const dbPath = path.resolve(__dirname, '../Dispatch.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error(err);
    else console.log('Base de datos conectada.');
});

// GET todos
app.get('/heroes', (req, res) => {
    db.all('SELECT * FROM Heroes', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// GET uno
app.get('/heroes/:id', (req, res) => {
    db.get('SELECT * FROM Heroes WHERE ID = ?', [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Héroe no encontrado' });

        res.json(row);
    });
});

// POST crear
app.post('/heroes', (req, res) => {
    const heroe = req.body;

    const sql = `
        INSERT INTO Heroes 
        (NombreHeroe, NombreReal, Edad, LugarNacimiento, FechaReclutamiento, Activo, Mutante, Altura, Descripcion) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    db.run(sql,
        [
            heroe.NombreHeroe,
            heroe.NombreReal,
            heroe.Edad,
            heroe.LugarNacimiento,
            heroe.FechaReclutamiento,
            heroe.Activo,
            heroe.Mutante,
            heroe.Altura,
            heroe.Descripcion
        ],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID, ...hero });
        }
    );
});

// PUT editar
app.put('/heroes/:id', (req, res) => {
    const hero = req.body;

    const sql = `
        UPDATE Heroes SET
            NombreHeroe = ?,
            NombreReal = ?,
            Edad = ?,
            LugarNacimiento = ?,
            FechaReclutamiento = ?,
            Activo = ?,
            Mutante = ?,
            Altura = ?,
            Descripcion = ?
        WHERE ID = ?`;

    db.run(sql,
        [
            hero.NombreHeroe,
            hero.NombreReal,
            hero.Edad,
            hero.LugarNacimiento,
            hero.FechaReclutamiento,
            hero.Activo,
            hero.Mutante,
            hero.Altura,
            hero.Descripcion,
            req.params.id
        ],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            if (this.changes === 0) return res.status(404).json({ error: 'Héroe no encontrado' });
            res.json({ message: 'Héroe actualizado correctamente' });
        }
    );
});

// DELETE borrar
app.delete('/heroes/:id', (req, res) => {
    db.run('DELETE FROM Heroes WHERE ID = ?', [req.params.id], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: 'Héroe no encontrado' });

        res.json({ message: 'Héroe eliminado correctamente' });
    });
});

// Servidor
app.listen(3000, () => {
    console.log('Servidor escuchando en http://localhost:3000');
});
