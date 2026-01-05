const express = require('express');
const router = express.Router();
const peopleController = require('../controllers/peopleController');

// GET all people
router.get('/', peopleController.getAllPeople);

// GET a single person by ID
router.get('/:id', peopleController.getPeopleById);

// POST create a new person
router.post('/', peopleController.createPerson);

// PUT update a person
router.put('/:id', peopleController.updatePerson);

// DELETE a person
router.delete('/:id', peopleController.deletePerson);

module.exports = router;
