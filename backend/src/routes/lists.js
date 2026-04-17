const express = require('express');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const [lists] = await pool.query(
      'SELECT * FROM user_lists WHERE user_id = ?',
      [req.userId]
    );
    res.json({ lists });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch lists' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const { listName, filename, words } = req.body;

    const [result] = await pool.query(
      'INSERT INTO user_lists (user_id, list_name, filename) VALUES (?, ?, ?)',
      [req.userId, listName, filename]
    );

    const listId = result.insertId;

    if (words && words.length > 0) {
      for (const word of words) {
        await pool.query(
          'INSERT INTO words_list (list_id, word) VALUES (?, ?)',
          [listId, word]
        );
      }
    }

    res.status(201).json({ message: 'List created', list: { id: listId, listName, filename } });
  } catch (error) {
    console.error('Create list error:', error);
    res.status(500).json({ error: 'Failed to create list' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const [lists] = await pool.query(
      'SELECT * FROM user_lists WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (lists.length === 0) {
      return res.status(404).json({ error: 'List not found' });
    }

    const [words] = await pool.query(
      'SELECT word FROM words_list WHERE list_id = ?',
      [req.params.id]
    );

    res.json({
      list: {
        ...lists[0],
        words: words.map(w => w.word)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch list' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const { listName, filename, words } = req.body;

    await pool.query(
      'UPDATE user_lists SET list_name = ?, filename = ? WHERE id = ? AND user_id = ?',
      [listName, filename, req.params.id, req.userId]
    );

    await pool.query('DELETE FROM words_list WHERE list_id = ?', [req.params.id]);

    if (words && words.length > 0) {
      for (const word of words) {
        await pool.query(
          'INSERT INTO words_list (list_id, word) VALUES (?, ?)',
          [req.params.id, word]
        );
      }
    }

    res.json({ message: 'List updated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update list' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    await pool.query(
      'DELETE FROM words_list WHERE list_id = ?',
      [req.params.id]
    );
    await pool.query(
      'DELETE FROM user_lists WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );
    res.json({ message: 'List deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete list' });
  }
});

router.get('/filename/:filename', auth, async (req, res) => {
  try {
    const pool = req.app.locals.pool;
    const [words] = await pool.query(
      'SELECT w.word FROM words_list w JOIN user_lists ul ON w.list_id = ul.id WHERE ul.filename = ? AND ul.user_id = ?',
      [req.params.filename, req.userId]
    );
    res.json(words.map(w => w.word));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch words' });
  }
});

module.exports = router;
