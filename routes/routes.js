const express = require('express');
const router = express.Router();
const controllers = require('../controllers/index');
const { r200, r204, r404, r422, rGenericError } = require('../common/httpResponse');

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

router.get('/:resource/:id', (req, res) => {
	const resource = req.params.resource;
	const id = req.params.id;
	const controller = controllers[resource];

	if (!controller) {
		r422(res, 'Invalid Resource');
		return;
	}

	if (!controller.get) {
		r422(res, 'Invalid Operation');
		return;
	}

	controller.getById(id)
		.then(data => {
			r200(res, data);
		})
		.catch(() => r404(res));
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
		.then(() => r204(res))
		.catch(err => rGenericError(res, err));
});

router.delete('/:resource/:id', (req, res) => {
	const resource = req.params.resource;
	const id = req.params.id;
	const controller = controllers[resource];

	if (!controller) {
		r422(res, 'Invalid Resource');
		return;
	}

	if (!controller.delete) {
		r422(res, 'Invalid Operation');
		return;
	}

	controller.delete(id)
		.then(() => r204(res, resource))
		.catch(err => rGenericError(res, err));
});

module.exports = router;
