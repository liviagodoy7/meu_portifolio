// src/components/Hero.jsx
import capa from '../assets/capa.jpg'; // Certifique-se de que a imagem 'capa.jpg' está em src/assets/
import React from 'react';

export default function Hero() {
  return (
    <section className="sec hero">
      <img src={capa} alt="Fundo de Capa" className="hero-background-img" /> 
      <div className="hero-content">
        <span className="tag">Futura designer gráfica</span>
        <h1 className="big-title">
          Livia de Godoy Carvalho
        </h1>
        <p>
          Prazer, seja bem vindo(a) ao meu portifólio 
        </p>
        <a href="#contato" className="btn-link">
          Vamos Conversar
        </a>
      </div>
    </section>
  );
}