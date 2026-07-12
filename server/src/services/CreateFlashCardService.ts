import {prisma } from "../database/prisma.js";

interface CreateFlashCardDTO {
    question: string;
    answer: string;
    category: string;
}


export class CreateFlashCardService {
    async execute({ question, answer, category }: CreateFlashCardDTO) {
        
        if (!question || !answer || !category) {
            throw new Error("Question, answer and category are required");
        }
        

        const flashcard = await prisma.flashcard.create({
            data: {
                question,
                answer,
                category,
            },
        });

        return flashcard;
    
    }
}