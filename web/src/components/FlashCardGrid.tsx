import type { Flashcard } from "../types/index.ts";
import {FlashCardItem} from "../components/FlashCardItem.tsx";
import { Button } from "./Button.tsx";
import  EmptyLogo  from "../assets/empty-logo.png"

interface FlashCardGridProps {
    flashcards: Flashcard[];
    onEdit: (card: Flashcard) => void;
    onDelete: (card: Flashcard) => void;
    onOpenCreateModal: () => void
}


export function FlashCardGrid({ flashcards, onEdit, onDelete, onOpenCreateModal }: FlashCardGridProps) {
    if (flashcards.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center gap-4  h-full">
                <img src={EmptyLogo} alt="Logo"  />
                <h3 className="font-sans font-normal text-[#717C82] text-sm">
                    Você ainda não possui flashcards.<br/>
                    Que tal criar um para comerçar?
                </h3>
                <Button 
                onClick={onOpenCreateModal}
                className='bg-primary rounded-full py-2.5 px-6 text-white font-bold text-sm'>Novo Flashcard
                </Button>
            </div>
        )
    }
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
      {flashcards.map((flashcard) => (
        <FlashCardItem
          key={flashcard.id}
          flashcard={flashcard}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
    )
}