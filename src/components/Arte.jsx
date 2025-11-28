import React from 'react';

const projetos = [
    { 
        titulo: "E-commerce Moderno", 
        imagem: "/assets/ecommerce.png", 
        descricao: "Desenvolvimento de front-end com HTML e CSS para loja online",
        link: "https://liviagodoy7.github.io/godoy-photo/index.html"
    },
    { 
        titulo: "Site com Acessibilidade", 
        imagem: "/assets/acessibilidade.png", 
        descricao: "Foco em ferramentas e extensões acessíveis para TDAH",
        link: "https://liviagodoy7.github.io/hoquei.acessivel/"
    },
    { 
        titulo: "Hospedagens Diferentes", 
        imagem: "/assets/hospedagens.png", 
        descricao: "Hospedagens em Infinityfree, Render e Github Pages",
        link: "https://liviagodoy7.github.io/hospedagens/"
    }
];

export default function Pilares() {
  return (
    <section className="sec projetos">
      <h2 className="title">Meus Projetos</h2>
      <div className="projetos-grid">
        {projetos.map((projeto, index) => (
            <div key={index} className="projeto-card">
                <img src={projeto.imagem} alt={projeto.titulo} className="projeto-img" />
                <h3>{projeto.titulo}</h3>
                <p>{projeto.descricao}</p>
                <a href={projeto.link} target="_blank" rel="noopener noreferrer" className="btn-link">
                    Ver Projeto
                </a>
            </div>
        ))}
      </div>
    </section>
  );  
}