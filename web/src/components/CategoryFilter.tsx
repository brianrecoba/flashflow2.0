import { CATEGORIES } from "../utils/categories";

interface CategoryFilterProps {
    selectedCategory: string | null;
    onSelectCategory: (category: string | null) => void;
}

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
    return (
        <div className=" flex justify-between items-center mt-10 mb-8">
            <div>
                <span className="font-sans font-bold text-primary text-[10px]">PAINEL DE APRENDIZADO</span>
                <h1 className="font-manrope font-extrabold text-gray text-4xl">Domine tecnologia com foco <br/>total.</h1>
            </div>
            <div>
                <div className="flex flex-wrap  items-center justify-center p-3 rounded-full bg-secondary">
      {/* Botão para limpar filtros (Ver Todos) */}
      <button
        onClick={() => onSelectCategory(null)}
        className={`px-4 py-2 rounded-full text-(--font-size-sm) font-semibold font-sans transition-all cursor-pointer 
          ${selectedCategory === null 
            ? 'bg-[#F3E8FF] text-primary '
            : 'bg-secondary text-gray'
          }`}
      >
        Tudo
      </button>

      {/* Botões mapeados dinamicamente das nossas constantes */}
      {CATEGORIES.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-4 py-2 rounded-full text-(--font-size-sm) font-sans font-semibold transition-all cursor-pointer 
              ${isSelected 
                ? 'bg-[#F3E8FF] text-primary ' 
                : 'bg-secondary text-gray'
              }`}
          >
            {category}
          </button>
        );
      })}
    </div>
            </div>

        </div>

    )

} 
