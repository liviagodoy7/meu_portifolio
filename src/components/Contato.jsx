// src/components/Contato.jsx
import React from 'react';

export default function Contato() {
  return (
    <section className="sec contato" id="contato">
      <h2 className="title">Entre em Contato</h2>
      <div className="contato-grid">
        <div className="contato-item">
          <h3>E-mail Profissional</h3>
          <p>liviadegodoycarvalho@gmail.com.br</p>
        </div>
        <div className="contato-item">
          <h3>LinkedIn</h3>
          <a href="https://github.com/liviagodoy7">Meu perfil profissional</a>
          
        </div>
        <div className="contato-item">
          <h3>GitHub</h3>
          <a href="https://github.com/liviagodoy7">Meu perfil no Github</a>
        </div>
      </div>
    </section>
  );
}