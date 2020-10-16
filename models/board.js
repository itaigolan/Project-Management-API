const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BoardSchema = new Schema({
	name: String,
	columns: [{
		type: Schema.Types.ObjectId,
		ref: 'Column'
	}]
});

module.exports = mongoose.model('Board', BoardSchema);
