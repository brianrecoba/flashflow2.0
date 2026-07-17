import type {Category} from './../utils/categories';


export interface Flashcard {
    id: string;
    question: string;
    answer: string;
    category: Category;
    created_at: string;
}