import { useRef, useEffect } from 'react';
import IconConfirmDelete from '../assets/icon-confirm-delete.png'

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
}: DeleteConfirmationModalProps) {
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

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="backdrop:bg-slate-900/50 p-8 rounded-2xl w-md h-87.5  shadow-2xl bg-white m-auto"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 ">
          <img src={IconConfirmDelete} alt=""/>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-manrope font-bold text-2xl text-gray">Tem certeza que deseja excluir
            este card?</h3>
          <p className="text-sm font-sans text-center text-base-gray">
            Esta ação não pode ser desfeita e o card será removido
            permanentemente da sua biblioteca.
          </p>
        </div>
        <div className="flex gap-3 w-full mt-2">
          <button
            type="button"
            onClick={onClose}
            className="h-13 w-46.5 px-4 py-2 text-sm font-bold text-base-gray bg-[#E1E9EE] rounded-full cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="h-13 w-46.5 px-4 py-2 text-sm font-bold text-white bg-[#9E3F4E] rounded-full cursor-pointer"
          >
            Excluir
          </button>
        </div>
      </div>
    </dialog>
  );
}