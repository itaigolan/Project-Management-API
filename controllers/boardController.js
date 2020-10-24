const Board = require('../models/board');

module.exports = {
	get: params => new Promise((rs, rj) => {
		Board.find(params)
			.then(data => rs(data))
			.catch(err => rj(err));
	}),

	getById: id => new Promise((rs, rj) => {
		Board.findById(id)
			.then(data => rs(data))
			.catch(err => rj(err));
	}),

	post: params => new Promise((rs, rj) => {
		Board.create(params)
			.then(() => rs())
			.catch(err => rj(err));
	}),

	delete: id => new Promise((rs, rj) => {
		Board.findByIdAndRemove(id)
			.then(() => rs())
			.catch(err => rj(err));
	}),
}
