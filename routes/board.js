const express = require('express');
const router = express.Router();

// GET list of boards /api/board
router.get('/', (req, res) => {
	res.send('GET /api/board');
});

// GET specific board /api/board/:id
router.get('/:id', (req, res) => {
	res.send('GET /api/board/:id');
});

// POST create board /api/board
router.post('/', (req, res) => {
	res.send('POST /api/board');
});

// PUT update board /api/board/:id
router.put('/:id', (req, res) => {
	res.send('PUT /api/board/:id');
});

// DELETE delete board /api/board/:id
router.delete('/:id', (req, res) => {
	res.send('DELETE /api/board/:id');
});

module.exports = router;
