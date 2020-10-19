const Board = require('../models/board');

module.exports = {
	get: params => new Promise((rs, rj) => {
		Board.find(params)
			.then(data => rs(data))
			.catch(err => rj(err));
	}),

	post: params => new Promise((rs, rj) => {
		Board.create(params)
			.then(() => rs())
			.catch(err => rj(err));
	}),
}
