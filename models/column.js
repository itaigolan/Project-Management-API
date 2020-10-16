const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ColumnSchema = new Schema({
	name: String,
	board: {
		type: Schema.Types.ObjectId,
		ref: 'Board'
	},
	taskList: [{
		type: Schema.Types.ObjectId,
		ref: 'Task'
	}]
});

module.exports = mongoose.model('Column', ColumnSchema);
