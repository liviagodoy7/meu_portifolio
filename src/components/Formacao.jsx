
import React from 'react';

const formacoes = [
    {
        curso: "Técnico me Desenvolvimento de Sistemas",
        instituicao: "SENAI Nami Jafet",
        periodo: "2024 - 2025",
        detalhe: "Curso integrado ao novo ensino médio"
    },
    {
        curso: "Ensino Médio",
        instituicao: "SESI 413 - Mogi das Cruzes",
        periodo: "2014 - 2025",
        detalhe: "Ensino fundamental e médio completo"
    },
    {
        curso: "Curso complementar de Power BI",
        instituicao: "SENAI Nami Jafet ",
        periodo: "2024",
        detalhe: "40 horas de conhecimento"
    }
];

export default function Formacao() {
  return (
    <section className="sec formacao">
      <h2 className="title">Minha Trajetória & Formação</h2>
      <div className="form-grid">
        {formacoes.map((item, index) => (
            <div key={index} className="form-card">
                <h3>{item.curso}</h3>
                <p><strong>{item.instituicao}</strong> | {item.periodo}</p>
                <p>{item.detalhe}</p>
            </div>
        ))}
      </div>
    </section>
  );
}