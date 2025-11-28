// src/components/Quem.jsx
import atleta from '../assets/atleta.jpg'; // Imagem 1
import familia from '../assets/familia.jpeg'; // Imagem 2
import React from 'react';

export default function Quem() {
  return (
    <section className="sec quem">
      <h2 className="title">Quem Sou Eu</h2>
      <div className="quem-flex">
        <div className="quem-imgs">
          <img src={atleta} alt="Foto Profissional" className="oval-img" />
          <img src={familia} alt="Foto Pessoal" className="oval-img" />
        </div>
        <div className="quem-text">
          <p>
            Me chamo Livia, tenho 17 anos, estou finalizando o ensino médio nesse ano de 2025, com o objetivo de rapidamente entrar ao mercado de trabalho.
          </p>
          <p>
            Desde nova tenho grande paixão pelo design e bastante experiência no que se diz a parte de mídia para redes sociais, principalmente utilizando ferramentas como canva e figma.
          </p>
          <p>
            Além disso, sou atleta de hóquei sobre a grama, o que me ajuda
            a me relacionar com outras pessoas e criar disciplina.
          </p>
        </div>
      </div>
    </section>
  );
}