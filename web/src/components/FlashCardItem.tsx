import type { Flashcard } from '../types/index.ts';
import ButtonReverseCard from '../assets/butto-reverse-card.png'
import IconEdit from '../assets/icon-pen.png'
import IconTrash from '../assets/icon-trash.png'
import { useState } from 'react';

interface FlashCardItemProps {
    flashcard: Flashcard;
    onEdit: (card: Flashcard) => void;
    onDelete: (card: Flashcard) => void;
}

export function FlashCardItem({ flashcard, onEdit, onDelete }: FlashCardItemProps) {
    const [isFlipped, setIsFlipped] = useState(false);


    if (isFlipped) {
        return (
            <div className="w-full min-h-80 bg-white rounded-2xl p-8 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <div className=" ">
                <span className=" rounded-full text-[11px]  font-semibold bg-[#F0F4F7] text-base-gray  mt-8 px-3 py-1 ">
                    {flashcard.category.toUpperCase()}
                </span>
            </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => onEdit(flashcard)}>
                           <img src={IconEdit} alt="" />
                        </button>
                        <button
                            onClick={() => onDelete(flashcard)}>
                            <img src={IconTrash} alt="" />
                        </button>
                    </div>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center py-4 gap-2">
                    <p className="font-sans font-normal text-center  tracking-wide text-base-gray text-sm">
                        {flashcard.question}
                    </p>
                    <h3 className="font-semibold text-center font-manrope text-base text-primary">
                        {flashcard.answer}
                    </h3>
                </div>
                <button className=' w-full flex justify-end ' onClick={() => setIsFlipped(false)}>
                    <img
                        className='h-9'
                        src={ButtonReverseCard} alt="" >
                    </img>
                </button>
            </div>
        );
    }
    return (
        <div className=" bg-white rounded-2xl shadow-sm flex flex-col justify-around min-h-80 px-8">
            <div className=" ">
                <span className=" rounded-full text-[11px]  font-semibold bg-[#F0F4F7] text-base-gray  mt-8 px-3 py-1 ">
                    {flashcard.category.toUpperCase()}
                </span>
            </div>
            <div className="flex  text-center justify-center mt-4 " >
                <span className=" font-manrope font-bold text-gray items-center justify-center mt-4">
                    {flashcard.question}
                </span>
            </div>
            <button className=' w-full flex justify-end ' onClick={() => setIsFlipped(true)}>
                <img
                    className='h-9'
                    src={ButtonReverseCard} alt="" >
                </img>
            </button>


        </div>
    );
}