const express = require('express');
const router = express.Router();

var columnList = [{
	name: 'column1'
},
{
	name: 'column2'
}
]

var board = [{
	name: 'project1',
	columns: columnList
}]

const db = {
	board: board,
	column: columnList
}

router.get('/:resource', (req, res) => {
	const resource = req.params.resource

	const data = db[resource]
	if (!data) {
		res.json({
			confirmation: 'failure',
			data: 'Invalid request.'
		});
		return
	}

	res.json({
		confirmation: 'success',
		data: data
	});

});

module.exports = router;
