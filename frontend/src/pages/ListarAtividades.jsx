
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ListarAtividades() {
    const [atividades, setAtividades] = useState([]);
    const [filtros, setFiltros] = useState({
        destino: '',
        data: '',
        precoMax: ''
    });

    const fetchAtividades = async () => {
        try {
            const token = localStorage.getItem('token');

            const res = await axios.get('http://localhost:3001/atividades', {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });

            // Busca o destino para cada atividade
            const atividadesComDestino = await Promise.all(
                res.data.map(async (atividade) => {
                    try {
                        const destinoRes = await axios.get(`http://localhost:3001/destinos/${atividade.destinoId}`, {
                            headers: { Authorization: `Bearer ${token}` }
                        });
                        return {
                            ...atividade,
                            destinoNome: destinoRes.data.nome
                        };
                    } catch (err) {
                        console.error(`Erro ao buscar destino ${atividade.destinoId}`, err);
                        return { ...atividade, destinoNome: 'Destino não encontrado' };
                    }
                })
            );

            setAtividades(atividadesComDestino);

        } catch (error) {
            console.error("Erro ao buscar atividades:", error);
        }
    };

    useEffect(() => {
        fetchAtividades();
    }, []);

    // Aplica os filtros
    const atividadesFiltradas = atividades.filter((atividade) => {
        const destinoOk = filtros.destino
            ? atividade.destinoNome.toLowerCase().includes(filtros.destino.toLowerCase())
            : true;

        const dataOk = filtros.data
            ? atividade.data?.slice(0, 10) === filtros.data // formato yyyy-mm-dd
            : true;

        const precoOk = filtros.precoMax
            ? atividade.preco <= parseFloat(filtros.precoMax)
            : true;

        return destinoOk && dataOk && precoOk;
    });

    return (
        <div>
            <h2>Lista de Atividades</h2>

            {/* Campos de filtro */}
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Filtrar por destino"
                    value={filtros.destino}
                    onChange={(e) => setFiltros({ ...filtros, destino: e.target.value })}
                />
                <input
                    type="date"
                    value={filtros.data}
                    onChange={(e) => setFiltros({ ...filtros, data: e.target.value })}
                />
                <input
                    type="number"
                    placeholder="Preço máximo"
                    value={filtros.precoMax}
                    onChange={(e) => setFiltros({ ...filtros, precoMax: e.target.value })}
                />
            </div>

            {/* Lista filtrada */}
            <ul>
                {atividadesFiltradas.map((atividade) => (
                    <li key={atividade.id}>
                    <strong>{atividade.nome}</strong> - {atividade.descricao} <br />
                    <em>ID:</em> {atividade.id} <br />
                    <em>Destino:</em> {atividade.destinoNome} <br />
                    <em>Início:</em> {atividade.dataInicio?.slice(0, 10)} <br />
                    <em>Fim:</em> {atividade.dataFim?.slice(0, 10)} <br />
                    <em>Preço:</em> {atividade.preco}
                    </li>

                ))}
            </ul>
        </div>
    );
}
