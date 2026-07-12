import { Request, Response } from 'express';
import { UpdateFlashCardService } from '../services/UpdateFlashCardService.js';

export class UpdateFlashCardController {
    async handle(req: Request, res: Response) {
        try {
            const { id } = req.params as { id: string };
            const { question, answer, category } = req.body;

            const updateFlashCardService = new UpdateFlashCardService();
            const updatedFlashCard = await updateFlashCardService.execute({
                 id,
                 question, 
                 answer, 
                 category 
                });
           return res.status(200).json(updatedFlashCard);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }
}