import { CategoryFilter } from "./components/CategoryFilter"
import { FlashCardGrid } from "./components/FlashCardGrid"
import { Header } from "./components/Header"
import { FlashCardModal } from "./components/FlashCardModal"

import { api } from './services/api'

import { useEffect, useState } from "react"
import type { Flashcard } from "./types"
import type { Category } from './utils/categories';
import { DeleteConfirmationModal } from "./components/DeleteConfirmationModal"

export function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => {
    setCardBeingEdited(null)
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
  }


  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [flashCards, setFlashCards] = useState<Flashcard[]>([]);


  useEffect(() => {
    async function loadFlashcards() {
      try {
        const response = await api.get<Flashcard[]>('/flashcards');
        setFlashCards(response.data);
      } catch (error) {
        console.error("Erro ao buscar flashcards do banco:", error);
        alert("Não foi possível carregar os flashcards. O backend está rodando?");
      }
    }
    loadFlashcards();
  }, [])

  const handleSaveCard = async (data: { question: string; answer: string; category: Category }) => {
    try {
      if(cardBeingEdited) {
        const response = await api.put<Flashcard>(`/flashcards/${cardBeingEdited.id}`, {
          category: data.category,
          question: data.question,
          answer: data.answer,
        });

        setFlashCards(prevCards => 
          prevCards.map(card => card.id === cardBeingEdited.id ? response.data : card)
        );
      }else{
        const response = await api.post<Flashcard>('/flashcards', {
          category: data.category,
          question: data.question,
          answer: data.answer,
        });

        setFlashCards(prevCards => [response.data, ...prevCards]);
      }
    } catch (error) {
      console.error("Erro ao salvar o flashcard no banco:", error);
      alert("Erro ao salvar no banco de dados.");
    } finally {
      handleCloseModal();
    }
  };

  const handleDeleteClick = (card: Flashcard) => {
    setCardBeingDeleted(card);
    setIsDeleteModalOpen(true);
  }

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [cardBeingEdited, setCardBeingEdited] = useState<Flashcard | null>(null);
  const [cardBeingDeleted, setCardBeingDeleted] = useState<Flashcard | null>(null);

  const handleConfirmDelete = async () => {
    if (!cardBeingDeleted) return; // Se não tiver nenhum card selecionado, não faz nada

    try {
      // Deleta do SQLite usando o ID do card que guardamos no estado
      await api.delete(`/flashcards/${cardBeingDeleted.id}`);

      // Remove da tela atualizando o estado do React
      setFlashCards(prevCards => prevCards.filter(card => card.id !== cardBeingDeleted.id));
    } catch (error) {
      console.error("Erro ao deletar o flashcard:", error);
      alert("Não foi possível excluir o flashcard do banco de dados.");
    } finally {
      // No final, fecha o modal e limpa o card temporário da memória
      setIsDeleteModalOpen(false);
      setCardBeingDeleted(null);
    }
  };
  

  const handleEdit = (card: Flashcard) => {
    setCardBeingEdited(card);
    setIsModalOpen(true)

  };

  const filteredCards = selectedCategory
    ? flashCards.filter(card => card.category === selectedCategory)
    : flashCards;

  return (
    <div className="flex flex-col  bg-background px-8 ">

      <Header onClick={handleOpenModal} />
      <CategoryFilter selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
      <FlashCardGrid
        flashcards={filteredCards}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
        onOpenCreateModal={handleOpenModal}
      />
      <FlashCardModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveCard}

      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setCardBeingDeleted(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )

}

