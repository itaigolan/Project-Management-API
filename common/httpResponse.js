const r200 = (res, data) => {
	res.json({
		status: 200,
		data: data
	});
};

const r204 = res => {
	res.json({
		message: `call succeeded`,
		status: 204
	});
};

const r404 = res => {
	res.json({
		message: 'resource not found',
		status: 404
	});
};

const r422 = (res, message) => {
	res.json({
		message: message,
		status: 422
	});
};

const rGenericError = (res, err) => {
	res.json({
		message: err.message,
		status: err.status
	});
}

module.exports = {
	r200,
	r204,
	r404,
	r422,
	rGenericError
};
