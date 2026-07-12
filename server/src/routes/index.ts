import { Router } from 'express'
import { flashcardsRoutes } from './flashcards.routes.js'

export const routes = Router()

routes.use('/flashcards', flashcardsRoutes)