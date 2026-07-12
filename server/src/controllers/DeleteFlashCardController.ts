import {Request, Response} from 'express'
import {DeleteFlashCardService} from '../services/DeleteFlashCardService.js'

export class DeleteFlashCardController {
    async handle(req: Request, res: Response) {
        try{
            const {id} = req.params
            const deleteFlashCardService = new DeleteFlashCardService();

            if(!id || typeof id !== 'string'){
                return res.status(400).json({ message: "ID inválido" });

            }

            const result = await deleteFlashCardService.execute({id});
            return res.status(200).json(result)
            
        }catch(error : any){
           return res.status(400).json({ message: "Error:", error: error.message})
        }

    }
}