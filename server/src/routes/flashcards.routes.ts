import {Router} from 'express';

import {CreateFlashCardController} from '../controllers/CreateFlashCardController.js';
import {ListFlashCardController} from '../controllers/ListFlashCardController.js';
import {DeleteFlashCardController} from '../controllers/DeleteFlashCardController.js';
import {UpdateFlashCardController} from '../controllers/UpdateFlashCardController.js';

export const flashcardsRoutes = Router();

const createFlashCardController = new CreateFlashCardController();
const listFlashCardController = new ListFlashCardController();
const deleteFlashCardController = new DeleteFlashCardController();
const updateFlashCardController = new UpdateFlashCardController();

//CREATE
flashcardsRoutes.post('/', createFlashCardController.handle);
//READ
flashcardsRoutes.get('/', listFlashCardController.handle);
//DELETE
flashcardsRoutes.delete('/:id', deleteFlashCardController.handle);
//UPDATE
flashcardsRoutes.put('/:id', updateFlashCardController.handle);