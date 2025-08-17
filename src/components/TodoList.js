import React, { useState } from 'react';

function ListaTarefas() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);

  const adicionarTarefa = () => {
    if (tarefa.trim() !== '') {
      setTarefas([...tarefas, tarefa]);
      setTarefa('');
    }
  };

  const excluirTarefa = (indice) => {
    const novasTarefas = tarefas.filter((_, i) => i !== indice);
    setTarefas(novasTarefas);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Lista de Tarefas</h2>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Nova tarefa"
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
        />
        <button className="btn btn-primary" onClick={adicionarTarefa}>
          Adicionar
        </button>
      </div>

      <ul className="list-group">
        {tarefas.map((t, indice) => (
          <li key={indice} className="list-group-item d-flex justify-content-between align-items-center">
            {t}
            <button className="btn btn-danger btn-sm" onClick={() => excluirTarefa(indice)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTarefas;
