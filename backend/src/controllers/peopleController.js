const db = require('../database');

exports.getAllPeople = async (req, res) => {
  try {
    const connection = await db.getConnection();
    const [results] = await connection.query('SELECT * FROM people');
    connection.release();
    res.json(results);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.getPeopleById = async (req, res) => {
  try {
    const id = req.params.id;
    const connection = await db.getConnection();
    const [results] = await connection.query('SELECT * FROM people WHERE id = ?', [id]);
    connection.release();
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Person not found' });
    }
    res.json(results[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.createPerson = async (req, res) => {
  try {
    const { firstName, lastName, email, phone } = req.body;
    
    if (!firstName || !lastName || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const connection = await db.getConnection();
    const [results] = await connection.query(
      'INSERT INTO people (firstName, lastName, email, phone) VALUES (?, ?, ?, ?)',
      [firstName, lastName, email, phone]
    );
    connection.release();
    
    res.status(201).json({ 
      id: results.insertId,
      firstName,
      lastName,
      email,
      phone
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.updatePerson = async (req, res) => {
  try {
    const id = req.params.id;
    const { firstName, lastName, email, phone } = req.body;
    
    if (!firstName || !lastName || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const connection = await db.getConnection();
    const [results] = await connection.query(
      'UPDATE people SET firstName = ?, lastName = ?, email = ?, phone = ? WHERE id = ?',
      [firstName, lastName, email, phone, id]
    );
    connection.release();
    
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Person not found' });
    }
    res.json({ 
      id: parseInt(id),
      firstName,
      lastName,
      email,
      phone
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.deletePerson = async (req, res) => {
  try {
    const id = req.params.id;
    const connection = await db.getConnection();
    const [results] = await connection.query('DELETE FROM people WHERE id = ?', [id]);
    connection.release();
    
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Person not found' });
    }
    res.json({ message: 'Person deleted successfully' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Database error' });
  }
};
