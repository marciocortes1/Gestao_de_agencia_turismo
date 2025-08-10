
import React, { useState } from 'react';
import axios from 'axios';

export default function CriarReserva() {
  const [form, setForm] = useState({
    data: '',
    status: 'Pendente',
    numParticipantes: 1,
    notas: '',
    atividadeId: '',
    participantes: [
      { nome: '', nacionalidade: '', idade: '' }
    ]
  });

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleParticipanteChange = (index, field, value) => {
    const novosParticipantes = [...form.participantes];
    novosParticipantes[index][field] = value;
    setForm({ ...form, participantes: novosParticipantes });
  };

  const adicionarParticipante = () => {
    setForm({ ...form, participantes: [...form.participantes, { nome: '', nacionalidade: '', idade: '' }] });
  };

  const removerParticipante = (index) => {
    const novosParticipantes = form.participantes.filter((_, i) => i !== index);
    setForm({ ...form, participantes: novosParticipantes });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:3001/reservas', form, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setMsg('Reserva criada com sucesso!');
      setForm({
        data: '',
        status: 'Pendente',
        numParticipantes: 1,
        notas: '',
        atividadeId: '',
        participantes: [{ nome: '', nacionalidade: '', idade: '' }]
      });
    } catch (error) {
      console.error(error);
      setMsg('Erro ao criar reserva.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h2>Criar Reserva</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Data:</label><br />
          <input
            type="date"
            name="data"
            value={form.data}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Status:</label><br />
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Confirmada">Confirmada</option>
            <option value="Pendente">Pendente</option>
            <option value="Cancelada">Cancelada</option>
          </select>
        </div>

        <div>
          <label>Número de Participantes:</label><br />
          <input
            type="number"
            name="numParticipantes"
            min="1"
            value={form.numParticipantes}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Notas:</label><br />
          <textarea
            name="notas"
            value={form.notas}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Atividade ID:</label><br />
          <input
            type="number"
            name="atividadeId"
            value={form.atividadeId}
            onChange={handleChange}
            required
          />
        </div>

        <h3>Participantes</h3>
        {form.participantes.map((p, i) => (
          <div key={i} style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
            <input
              placeholder="Nome"
              value={p.nome}
              onChange={(e) => handleParticipanteChange(i, 'nome', e.target.value)}
              required
            />
            <input
              placeholder="Nacionalidade"
              value={p.nacionalidade}
              onChange={(e) => handleParticipanteChange(i, 'nacionalidade', e.target.value)}
              required
            />
            <input
              placeholder="Idade"
              type="number"
              value={p.idade}
              onChange={(e) => handleParticipanteChange(i, 'idade', e.target.value)}
              required
            />
            {form.participantes.length > 1 && (
              <button type="button" onClick={() => removerParticipante(i)}>Remover</button>
            )}
          </div>
        ))}
        <button type="button" onClick={adicionarParticipante}>Adicionar Participante</button>

        <br /><br />
        <button type="submit" disabled={loading}>
          {loading ? 'Criando reserva...' : 'Criar Reserva'}
        </button>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
}
