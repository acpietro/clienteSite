import { useState } from "react";
import './carrosel.css';
import imagem1 from './assets/Card-Cardapio1.jpg';
import imagem2 from './assets/Card-Cardapio2.jpg';
import imagem3 from './assets/Card-Cardapio3.jpg';
import imagem4 from './assets/Card-Cardapio4.jpg';
import imagem5 from './assets/Card-Cardapio5.jpg';
import imagem6 from './assets/Card-Cardapio6.jpg';
export default function Carrossel() {
  const cardWidth = 236; // 220 + 16 gap
  const total = 6;
  const visible = 3;
    
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < total - visible) {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const offset = Math.min(current * cardWidth, (total - visible) * cardWidth);

  return (
    <div className="menu-section">
      <p className="menu-label">Cardápio</p>
      <h2 className="menu-title">Nossos Destaques</h2>

      <div className="carousel-wrapper">
        <div className="nav-row">
          <button className="nav-btn" onClick={prev}>←</button>
          <button className="nav-btn" onClick={next}>→</button>
        </div>

        <div className="cards-viewport">
          <div
            className="cards-track"
            style={{ transform: `translateX(-${offset}px)` }}
          >

            {/* CARD */}
            <div className="menu-card">
              <div className="card-placeholder sushi"><img src={imagem1} alt="Sushi Variado" /></div>
              <div className="card-gradient"></div>
              <div className="card-overlay"></div>
              <div className="card-body">
                <span className="card-tag">Especial</span>
                <p className="card-title">Sushi Variado</p>
                <p className="card-desc">
                  Seleção premium de nigiris e uramakis preparados na hora
                </p>
              </div>
            </div>

            <div className="menu-card">
              <div className="card-placeholder temaki"><img src={imagem2} alt="" /></div>
              <div className="card-gradient"></div>
              <div className="card-overlay"></div>
              <div className="card-body">
                <span className="card-tag">Popular</span>
                <p className="card-title">Temaki</p>
                <p className="card-desc">
                  Cones crocantes recheados com ingredientes frescos
                </p>
              </div>
            </div>

            <div className="menu-card">
              <div className="card-placeholder sashimi"><img src={imagem3} alt="Sashimi" /></div>
              <div className="card-gradient"></div>
              <div className="card-overlay"></div>
              <div className="card-body">
                <span className="card-tag">Premium</span>
                <p className="card-title">Sashimi</p>
                <p className="card-desc">
                  Fatias perfeitas de peixe fresco do dia
                </p>
              </div>
            </div>

            <div className="menu-card">
              <div className="card-placeholder yakisoba"><img src={imagem4} alt="Yakissoba" /></div>
              <div className="card-gradient"></div>
              <div className="card-overlay"></div>
              <div className="card-body">
                <span className="card-tag">Quente</span>
                <p className="card-title">Yakissoba</p>
                <p className="card-desc">
                  Macarrão salteado com legumes e proteínas
                </p>
              </div>
            </div>

            <div className="menu-card">
              <div className="card-placeholder sunomono"><img src={imagem5} alt="Sunomono" /></div>
              <div className="card-gradient"></div>
              <div className="card-overlay"></div>
              <div className="card-body">
                <span className="card-tag">Leve</span>
                <p className="card-title">Sunomono</p>
                <p className="card-desc">
                  Salada japonesa agridoce com pepino
                </p>
              </div>
            </div>

            <div className="menu-card">
              <div className="card-placeholder bento"><img src={imagem6} alt="Bento Box" /></div>
              <div className="card-gradient"></div>
              <div className="card-overlay"></div>
              <div className="card-body">
                <span className="card-tag">Completo</span>
                <p className="card-title">Bento Box</p>
                <p className="card-desc">
                  Combinado completo com arroz e acompanhamentos
                </p>
              </div>
            </div>

          </div>
          <div className="fade-right"></div>
        </div>
      </div>
    </div>
  );
}