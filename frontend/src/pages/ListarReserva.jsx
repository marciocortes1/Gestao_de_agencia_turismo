import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ListarReserva() {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [filtros, setFiltros] = useState({
    status: '',
    atividadeId: ''
  });

  const fetchReservas = async () => {
    setLoading(true);
    setMsg('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3001/reservas', {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Para cada reserva, buscar participantes
      const reservasComParticipantes = await Promise.all(
        res.data.map(async (reserva) => {
          try {
            const participantesRes = await axios.get(
              `http://localhost:3001/reservas/${reserva.id}/participantes`,
              { headers: { Authorization: `Bearer ${token}` } }
            );
            return { ...reserva, participantes: participantesRes.data };
          } catch (err) {
            console.error(`Erro ao buscar participantes da reserva ${reserva.id}`, err);
            return { ...reserva, participantes: [] };
          }
        })
      );

      setReservas(reservasComParticipantes);
    } catch (error) {
      console.error('Erro ao buscar reservas:', error);
      setMsg('Erro ao buscar reservas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservas();
  }, []);

  const reservasFiltradas = reservas.filter((reserva) => {
    const statusOk = filtros.status ? reserva.status === filtros.status : true;
    const atividadeOk = filtros.atividadeId ? String(reserva.atividadeId) === filtros.atividadeId : true;
    return statusOk && atividadeOk;
  });

  return (
    <div style={{ maxWidth: 800, margin: 'auto', padding: 20 }}>
      <h2>Lista de Reservas</h2>

      {/* Filtros */}
      <div style={{ marginBottom: 20 }}>
        <select
          value={filtros.status}
          onChange={(e) => setFiltros({ ...filtros, status: e.target.value })}
        >
          <option value="">Filtrar por status</option>
          <option value="Confirmada">Confirmada</option>
          <option value="Pendente">Pendente</option>
          <option value="Cancelada">Cancelada</option>
        </select>

        <input
          type="number"
          placeholder="Filtrar por Atividade ID"
          value={filtros.atividadeId}
          onChange={(e) => setFiltros({ ...filtros, atividadeId: e.target.value })}
          style={{ marginLeft: 10 }}
        />
      </div>

      {loading ? (
        <p>Carregando reservas...</p>
      ) : msg ? (
        <p>{msg}</p>
      ) : reservasFiltradas.length === 0 ? (
        <p>Nenhuma reserva encontrada.</p>
      ) : (
        <ul>
          {reservasFiltradas.map((reserva) => (
            <li
              key={reserva.id}
              style={{ marginBottom: 20, borderBottom: '1px solid #ccc', paddingBottom: 10 }}
            >
              <strong>Data:</strong> {reserva.data?.slice(0, 10)} <br />
              <strong>Status:</strong> {reserva.status} <br />
              <strong>Número de Participantes:</strong> {reserva.numParticipantes} <br />
              <strong>Notas:</strong> {reserva.notas || '-'} <br />
              <strong>Atividade ID:</strong> {reserva.atividadeId} <br />
              <strong>Participantes:</strong>
              <ul>
                {reserva.participantes && reserva.participantes.length > 0 ? (
                  reserva.participantes.map((p, i) => (
                    <li key={i}>
                      {p.nome} - {p.nacionalidade} - {p.idade} anos
                    </li>
                  ))
                ) : (
                  <li>Sem participantes cadastrados</li>
                )}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
