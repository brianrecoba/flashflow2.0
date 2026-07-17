import { useEffect, useRef } from "react";

import { CATEGORIES, type Category } from "../utils/categories";


interface FlashCardModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: { question: string, answer: string, category: Category }) => void
}

export function FlashCardModal({ isOpen, onClose, onSave }: FlashCardModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialogElement = dialogRef.current;
        if (!dialogElement) return;

        if (isOpen) {
            dialogElement.showModal();
        } else {
            dialogElement.close();
        }
    }, [isOpen]);
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    const formData = new FormData(event.currentTarget);
    const question = formData.get('question') as string;
    const answer = formData.get('answer') as string;
    const category = formData.get('category') as Category;

    onSave({ 
      question, 
      answer, 
      category 
    });

    

    onClose();
    event.currentTarget.reset()
  };

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            className="backdrop:bg-slate-900/70 p-8 rounded-2xl w-[90%] max-w-130 border border-slate-100 shadow-2xl bg-white m-auto"
        >
            <div>
                <h2 className="font-manrope font-black text-2xl text-gray">
                    Criar Flashcard
                </h2>
                <span className="font-sans font-normal text-base mt-1">
                    Organize seu conhecimento com precisão e clareza.
                </span>
            </div>


            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                    <label className="text-[10.4px] font-bold text-base-gray font-sans mt-6">CATEGORIA</label>
                    <select
                        name="category"
                        className="border border-[#D9E4EA] mt-2 rounded-lg  focus:outline-none bg-white cursor-pointer p-4"
                        required
                    >
                        <option className="font-sans text-sm" value="">Selecione a categoria do card</option>
                        {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col ">
                    <label className="text-[10.4px] font-bold text-base-gray font-sans ">PERGUNTA</label>
                    <input
                        name="question"
                        type="text"
                        placeholder="Ex: O que é uma Closure no JavaScript?"
                        className="flex align-bottom border border-[#D9E4EA] rounded-lg p-2 focus:outline-none mt-2 h-24"
                        required
                    />
                </div>

                <div className="flex flex-col gap-1 mt-2">
                    <label className="text-[10.4px] font-bold text-base-gray font-sans">RESPOSTA</label>
                    <textarea
                        name="answer"
                        placeholder="Ex: Uma closure é a combinação de uma função com o ambiente léxico..."
                        className="mt-2 border border-[#D9E4EA] rounded-lg p-2 focus:outline-none h-36 resize-none"
                        required
                    />
                </div>
                <div className="flex justify-around gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="h-13 w-53 px-4 py-2 text-sm font-bold text-base-gray bg-[#E1E9EE] rounded-full cursor-pointer"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="h-13 w-53  px-4 py-2 text-sm font-bold text-white bg-primary font-sans rounded-full cursor-pointer shadow-sm"
                    >
                        Salvar
                    </button>
                </div>

            </form>
        </dialog>
    );
}