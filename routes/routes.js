const express = require('express');
const router = express.Router();
const controllers = require('../controllers/index');
const { r200, r204, r422, rGenericError } = require('../common/httpResponse');

router.get('/:resource', (req, res) => {
	const resource = req.params.resource;
	const controller = controllers[resource];

	if (!controller) {
		r422(res, 'Invalid Resource');
		return;
	}

	if (!controller.get) {
		r422(res, 'Invalid Operation');
		return;
	}

	controller.get()
		.then(data => r200(res, data))
		.catch(err => rGenericError(res, err));
});

router.post('/:resource', (req, res) => {
	const resource = req.params.resource;
	const controller = controllers[resource];

	if (!controller) {
		r422(res, 'Invalid Resource');
		return;
	}

	if (!controller.post) {
		r422(res, 'Invalid Operation');
		return;
	}

	controller.post(req.body)
		.then(() => r204(res, resource))
		.catch(err => rGenericError(res, err));
});

module.exports = router;
