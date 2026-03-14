const db = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM services WHERE is_active = 1');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, description, icon } = req.body;
    const [result] = await db.query('INSERT INTO services (name, description, icon) VALUES (?,?,?)', [name, description, icon]);
    res.status(201).json({ message: 'Service created', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { name, description, icon, is_active } = req.body;
    await db.query('UPDATE services SET name=?, description=?, icon=?, is_active=? WHERE id=?', [name, description, icon, is_active, req.params.id]);
    res.json({ message: 'Service updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await db.query('DELETE FROM services WHERE id=?', [req.params.id]);
    res.json({ message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
