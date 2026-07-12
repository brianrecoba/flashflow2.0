import {Response, Request} from 'express';
import {ListFlashCardService} from '../services/ListFlashCardService.js';

export class ListFlashCardController {
    async handle(req: Request, res: Response) {
        const listFlashCardService = new ListFlashCardService();
        try {
            const flashcards = await listFlashCardService.execute();
            return res.status(200).json(flashcards);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
        
    }
}