import {prisma} from '../database/prisma.js'

interface DeleteFlashCardDTO {
    id: string;
    question?: string;
    answer?: string;
    category?: string;
}



export class UpdateFlashCardService {
    async execute({id, question, answer, category}: DeleteFlashCardDTO) {
        const flashCard = await prisma.flashcard.findUnique({
            where: {
                id: id
            }
        })

        if(!flashCard){
            throw new Error("FlashCard não encontrado")
        }

        const updatedFlashCard = await prisma.flashcard.update({
            where: {
                id: id
            },
            data: {
                question,
                answer,
                category
            }
        })

        return updatedFlashCard;
    }

}