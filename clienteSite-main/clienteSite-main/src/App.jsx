import {   use, useEffect, useState } from 'react'
import './App.css'

import Header from './Header.jsx'
import Carrossel from './Carrossel.jsx'
import Unidades from './Unidades.jsx';

 function useRevealOnScroll() {
        // useEffect roda após o componente montar no DOM
          useEffect(() => {
  console.log('hook rodou!') // ← adiciona aqui para verificar se o hook está sendo chamado
                // função que revela elementos com a classe "reveal" quando eles entram na área visível da janela do usuário 
                const revealOnScroll = () => {
                   console.log('scroll detectado!') // ← e aqui para verificar se o evento de scroll está sendo capturado
                // seleciona TODOS os elementos com a classe "reveal" para verificar quais estão visíveis e quais devem ser revelados ou escondidos
                const reveals = document.querySelectorAll('.reveal');

                // diz a altura visivel da janela do usuário, para comparar com a posição dos elementos e decidir quando revelar
                const windowHeight = window.innerHeight;

                // Distância em px antes da borda inferior para começar a revelar
                const elementVisible = 150;

               // Percorre cada elemento com a classe "reveal"
                reveals.forEach((el) => {

                // Pega a posição do topo do elemento em relação à janela
                // (diminui conforme o usuário rola pra baixo)
                const elementTop = el.getBoundingClientRect().top;

                  // Se o elemento já entrou na área visível (com margem de 150px)...
                    if (elementTop < windowHeight - elementVisible) {
                      el.classList.add('active');    // ...revela o elemento
                    } else {
                       el.classList.remove('active'); // ...ou esconde se saiu da tela
                    }
          });
        };

    // Roda uma vez na montagem para revelar elementos já visíveis
    setTimeout(revealOnScroll, 150);

    // windows.addEventListener  adiciona um ouvinte de evento para o scroll, chamando a função de revelar sempre que o usuário rolar a página e verificar quais elementos devem ser revelados ou escondidos
    window.addEventListener('scroll', revealOnScroll);
        
    // este return é para limpar o listener quando o componente desmontar, evitando vazamento de memória e erros 
    return () => window.removeEventListener('scroll', revealOnScroll);

  }, []); // o array vazio [] garante que o useEffect rode apenas uma vez, na montagem do componente, e não em atualizações subsequentes e ficar escondendo e revelando os elementos toda vez que o usuário rolar a página, o que é o comportamento desejado para esse efeito de scroll reveal.
}
function App() 
{
     useRevealOnScroll(); // Chama o hook personalizado para ativar o efeito de revelar elementos ao rolar a página

  return (
    <div> {/* ELEMENTO PAI tudo precisa estar em uma div */}
    <div>
      <Header />
      </div>
        <div className="fundo "  id='home'>
        <h2>Bem-vindo ao Sushi Express Station!</h2>
        <p className='p-fundo'>Aonde seu destino é comer bem!</p>
        <button className='btn-fundo'>Ver Cardápio</button>
        <button className='btn-fundo2'>Nossas Unidades</button>
        </div>
      <hr />
    
       <div className='container-promocoes reveal' id='promocoes'>
      <h1>Promoções</h1>
      <div className='promocoes'>
        <div className='promocao-card1'>
          
          <h2>Segunda-feira: Rodízio em dobro</h2>
          
          <p className='letra-promo'>Na compra de um rodízio, o segundo é grátis para você e um acompanhante. Aproveite para compartilhar o sabor do Japão com quem você ama!</p>
        </div>
        <div className='promocao-card card2'>
         
          <h2>Quarta-feira: Desconto no Delivery</h2>
           <div className='cont-prom'>
          <p className='letra-promo'>Peça pelo iFood ou Rappi e ganhe 20% de desconto em todos os pratos do nosso cardápio. A hora de saborear o melhor da culinária japonesa em casa é agora!</p>
          </div>
        </div>
        <div className='promocao-card card3 '>
          
          <h2>Sexta-feira: Happy Hour</h2>
             <div className='cont-prom'>
          <p className='letra-promo'>Das 18h às 21h, aproveite descontos especiais em nossos combinados e bebidas selecionadas. O jeito perfeito de começar o fim de semana com muito sabor!</p>
          </div>
        </div>
        <div className='promocao-card card4 '>
          <h2>Desconto para aniversariantes</h2>
          <div className='cont-prom'>
          <p className='letra-promo'>Comemore seu aniversário conosco e receba 25% de desconto em todos os pratos do nosso cardápio. A hora de saborear o melhor da culinária japonesa em casa é agora!</p>
           </div>
        </div>
      </div>
      
    </div>
      <div className="container-Cardap reveal" id="cardapio">
      <h1>Cardápio</h1>

       <Carrossel />
      </div>
      <div className='reveal'>
        <Unidades />
    </div>
      <div className="cards-container reveal">
      
      <div className="card green">
      
        <h2>Rodízio</h2>
        <p>
          Sirva-se à vontade com mais de 60 opções de pratos japoneses.
          Sushis, temakis, yakisoba, tempurá, teppanyaki e muito mais por um preço fixo.
        </p>

        <span className="price">A partir de R$89,90</span>

        <ul>
          <li>Mais de 60 opções</li>
          <li>Sobremesa inclusa</li>
          <li>Sem limite de tempo</li>
          <li>Camarão empanado</li>
        </ul>
      </div>

      <div className="card orange">
       
        <h2>À la Carte</h2>
        <p>
          Pratos individuais preparados com ingredientes selecionados
          para quem busca uma experiência mais exclusiva.
        </p>

        <span className="link">Consulte cardápio</span>

        <ul>
          <li>Pratos exclusivos</li>
          <li>Porções generosas</li>
          <li>Ingredientes premium</li>
          <li>Combinados especiais</li>
        </ul>
      </div>

      <div className="card purple">
        
        <h2>Delivery</h2>
        <p>
          Receba a qualidade Matsuya no conforto da sua casa.
          Disponível pelo iFood e Rappi.
        </p>

        <span className="link">Peça pelo app</span>

        <ul>
          <li>iFood</li>
          <li>Rappi</li>
          <li>Embalagem especial</li>
          <li>Entrega rápida</li>
        </ul>
      </div>
  
    </div>
    <h2 >Nossa Historia</h2>
   
      <div className='container-sobre reveal'  id='sobre'>
        <img src="./src/assets/Card-sobre.jpg" alt="Imagem Sobre" />
         <div className='texto-sobre'> 
          <h2 className='title'>Tradição japonesa com tecnologia de ponta</h2>
              <p>
                Fundada em 2018 no coração de São Paulo, a Sushi Express Station nasceu 
                com uma missão clara: levar a autêntica culinária japonesa a todos, com 
                agilidade, sabor e uma experiência única inspirada nas estações de metrô 
                e trem do Japão.
              </p>
                <p>
                 O nome "Sushi Express Station" carrega a essência do que somos velocidade 
                   sem abrir mão da qualidade, assim como os trens expressos japoneses que 
                    cruzam o país com precisão e elegância. Cada prato é uma parada em uma 
                    nova experiência gastronômica.
              </p>
                <p>
                  Hoje, com um cardápio que reúne mais de 50 opções de pratos frescos e 
                  cuidadosamente preparados, seguimos expandindo nossa presença em São Paulo, 
                  levando sabor, modernidade e tradição a cada cliente que embarca nessa 
                 jornada conosco.
                </p>
          </div>
      </div>
   





   <footer className='final'>
      <p>&copy; 2023 Sushi Express Station. Todos os direitos reservados.</p>
    </footer>

      
        
    </div>
   
  );

}

export default App;