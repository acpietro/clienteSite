import React, { useEffect, useState } from 'react';
import  luz from './assets/luz-esta.png';
import './Unidades.css';

function Unidades() {
  const [pagina, setState] = useState('Unidades');
  function renderizarPagina(){
    if(pagina === 'reser1'){
      return <Reser1 />
    }
  }


  return (
    <section class="section">
  <h2 class="section-title" id='unidades'>Nossas Unidades</h2>

  <div class="promo-banner">
    <p class="promo-label">Rodízio Japonês</p>
    <p class="promo-price"><span>A partir de R$</span> 89,90</p>
    <p class="promo-desc">Mais de 60 opções: Sashimi, Camarão, Carpaccio, Yakisoba e sobremesas</p>
    
  </div>

  <div class="price-options">
    <div class="price-opt">
      <p class="price-opt-label">Almoço Semanal</p>
      <p class="price-opt-value"><span>R$</span> 89,90</p>
    </div>
    <div class="price-opt">
      <p class="price-opt-label">Jantar Semanal</p>
      <p class="price-opt-value"><span>R$</span> 119,90</p>
    </div>
    <div class="price-opt">
      <p class="price-opt-label">Fins de Semana e Feriados</p>
      <p class="price-opt-value"><span>R$</span> 119,90</p>
    </div>
  </div>

  <div class="tags">
    <span class="tag tag-yellow"><span class="tag-dot"></span> Bem-estar Garantido</span>
    <span class="tag tag-green"><span class="tag-dot"></span> 5–8 anos: 50% off</span>
  </div>

  <div class="units-grid ">
    <div class="unit-card unit1">
      <div class="unit-placeholder bg-1"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">a Estação da Luz</p>
        <p class="unit-address">Avenida Prestes Maia, 925, – Estação da Luz, em São Paulo.–SP</p>
        <p class="unit-phone">(11) 3105-2471</p>
        <div class="botoes">
            <button >Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit2">
      <div class="unit-placeholder bg-2"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">estação Julio prestes</p>
        <p class="unit-address">Praça Júlio Prestes, 148 – Santa Cecília, São Paulo., São Paulo–SP</p>
        <p class="unit-phone">(11) 3758-0268</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit3">
      <div class="unit-placeholder bg-3"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">estação Bras</p>
        <p class="unit-address"> Praça Agente Cícero, s/n.º – Brás, São Paulo.</p>
        <p class="unit-phone">(11) 3871-2121</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit4">
      <div class="unit-placeholder bg-4"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">Estação Pinheiros</p>
        <p class="unit-address"> Rua Capri, 145 – Pinheiros, São Paulo–SP</p>
        <p class="unit-phone">(11) 5539-1215</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit5">
      <div class="unit-placeholder bg-5"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">estação Pirituba</p>
        <p class="unit-address">Rua dos Camarões, s/nº,  bairro Vila Pirituba,  São Paulo–SP</p>
        <p class="unit-phone">(11) 2975-6226</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit6">
      <div class="unit-placeholder bg-6"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">estação morumbi</p>
        <p class="unit-address">Localizada na Avenida das Nações Unidas, 14.171, no bairro de Santo Amaro São Paulo–SP</p>
        <p class="unit-phone">(11) 5054-2721</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit7">
      <div class="unit-placeholder bg-7"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">Estação Ipiranga</p>
        <p class="unit-address"> Avenida Presidente Wilson, nº 3473, bairro Ipiranga, São Paulo–SP</p>
        <p class="unit-phone">(11) 2523-2626</p>
          <div class="botoes">
            <button >Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit8">
      <div class="unit-placeholder bg-8"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">Estação Liberdade</p>
        <p class="unit-address"> Praça da Liberdade, 133, no bairro da Liberdade, São Paulo–SP</p>
        <p class="unit-phone">(11) 5062-6684</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit9">
      <div class="unit-placeholder bg-9"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">Estação jundiai</p>
        <p class="unit-address"> Avenida União dos Ferroviários, s/nº, no bairro de Vila Arens, São Paulo–SP</p>
        <p class="unit-phone">(11) 3776-2512</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit10">
      <div class="unit-placeholder bg-10"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">Estação Tatuapé</p>
        <p class="unit-address"> Rua Melo Freire, s/nº (acesso do Metrô e Shoppings) e Rua Catiguá, s/nº (acesso da CPTM). São Paulo–SP</p>
        <p class="unit-phone">(11) 2401-3064</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    <div class="unit-card unit11">
      <div class="unit-placeholder bg-11"></div>
      <div class="unit-overlay">
        <span class="unit-logo">sushi express</span>
        <p class="unit-name">Estação Liberdade</p>
        <p class="unit-address">Praça da Liberdade, 133, no bairro da Liberdade, São Paulo–SP</p>
        <p class="unit-phone">(11) 2941-0875</p>
          <div class="botoes">
            <button>Reservar</button>
            <button>Ver Cardápio</button>
            <button>Delivery</button>
        </div>
      </div>
    </div>
    {renderizarPagina()}
  </div>
</section>
    
  );
}

   
export default Unidades;
