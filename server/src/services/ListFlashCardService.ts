import { prisma } from "../database/prisma.js";


export class ListFlashCardService {
    async execute() {
        const flashcards = await prisma.flashcard.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });
        return flashcards;
    }
    
}