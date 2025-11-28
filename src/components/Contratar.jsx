// src/components/Contratar.jsx
import React from 'react';

// Use Font Awesome Icons (assumindo que você usa ou pode adicionar a biblioteca)
// Caso contrário, use emojis ou mude o <i> para <span>
const habilidades = [
    { nome: "Boa Comunicação", icone: "fas fa-code" },
    { nome: "Organização", icone: "fas fa-server" },
    { nome: "Trabalho em equipe", icone: "fab fa-js" },
    { nome: "Proatividade", icone: "fas fa-mobile-alt" },
    { nome: "Empatia", icone: "fas fa-paint-brush" },
    { nome: "Resiliência emocional", icone: "fas fa-git-alt" }
];

export default function Contratar() {
  return (
    <section className="sec contratar">
      <h2 className="title">Minhas Principais Habilidades</h2>
      <div className="lista">
        {habilidades.map((habilidade, index) => (
            <div key={index} className="item-lista">
               
                <i className={habilidade.icone}></i> 
                <span>{habilidade.nome}</span>
            </div>
        ))}
      </div>
    </section>
  );
}