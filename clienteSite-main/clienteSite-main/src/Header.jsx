import { useState, useEffect } from 'react';
import './Header.css'; 

function Header() {
  const [scrolled, setScrolled] = useState(false); // scrolled 

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "header scrolled" : "header"}>
      
      <h1 >Sushi Express</h1>
      <nav className='navbar'>
        <h1 className='logo'></h1>
        <a href="#home">Home</a>
        <a href="#sobre">Sobre</a>
        <a href="#cardapio">Cardápio</a>
        <a href="#unidades">Unidades</a>
      </nav>
    </header>
  );
}

export default Header;