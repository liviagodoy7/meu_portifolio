import React from 'react';

const projetos = [
    { 
        titulo: "E-commerce Moderno", 
        imagem: "/assets/projeto1.png", 
        descricao: "Post para equipe com datas",
        
    },
    { 
        titulo: "Site com Acessibilidade", 
        imagem: "/assets/projeto2.png", 
        descricao: "Post para redes sociais de natal",
        
    },
    { 
        titulo: "Hospedagens Diferentes", 
        imagem: "/assets/projeto3.png", 
        descricao: "Post para comunicado empresarial",
        
    }
];

export default function Pilares() {
  return (
    <section className="sec projetos">
      <h2 className="title">Mais projetos</h2>
      <div className="projetos-grid">
        {projetos.map((projeto, index) => (
            <div key={index} className="projeto-card">
                <img src={projeto.imagem} alt={projeto.titulo} className="projeto-img" />
                <h3>{projeto.titulo}</h3>
                <p>{projeto.descricao}</p>
                
            </div>
        ))}
      </div>
    </section>
  );  
}