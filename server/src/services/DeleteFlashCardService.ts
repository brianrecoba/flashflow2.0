import {prisma} from '../database/prisma.js'

interface DeleteFlashCardDTO {
    id: string;
}

export class DeleteFlashCardService {
    async execute({ id }: DeleteFlashCardDTO) {
        const flashcard = await prisma.flashcard.findUnique({
            where: {
                id,
            },
        })

        if (!flashcard) {
            throw new Error('Flashcard not found');
        }

        await prisma.flashcard.delete({
            where: {
                id,
            },
        });

        return { message: 'Flashcard foi deletado com sucesso.' };
    }
}