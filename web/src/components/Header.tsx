import  Logo from '../assets/Logo.png'
import { Button } from './Button'

interface HeaderProps {
    onClick: (() => void)
}

export function Header({onClick} : HeaderProps) {
    return (
        <header className=" flex items-center justify-between py-5 ">
            <img src={Logo} alt="Logo" /> 
            <Button onClick={onClick} className='bg-primary rounded-full py-2.5 px-6 text-white font-bold text-sm'>Novo Flashcard</Button>
        </header>
    )
}