const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TaskSchema = new Schema({
	description: String,
	column: {
		type: Schema.Types.ObjectId,
		ref: 'Column'
	},
});

module.exports = mongoose.model('Task', TaskSchema);
