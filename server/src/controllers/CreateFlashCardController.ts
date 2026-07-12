import {Response, Request} from "express";
import {CreateFlashCardService} from "../services/CreateFlashCardService.js";

export class CreateFlashCardController {
    async handle(req: Request, res: Response) {
        const { question, answer, category } = req.body;

        const createFlashCardService = new CreateFlashCardService();

        try {
            const flashcard = await createFlashCardService.execute({ 
                question,
                answer,
                category,
            });
            return res.status(201).json(flashcard);
        }catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }
}
