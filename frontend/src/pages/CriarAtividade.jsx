
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function CriarAtividade() {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [destinoId, setDestinoId] = useState("");
  const [destinos, setDestinos] = useState([]);

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const fetchDestinos = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:3001/destinos", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDestinos(res.data);
      } catch (error) {
        console.error("Erro ao buscar destinos:", error);
      }
    };
    fetchDestinos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:3001/atividades",
        {
          nome,
          descricao,
          preco: parseFloat(preco),
          dataInicio,
          dataFim,
          destinoId: parseInt(destinoId),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMsg("Atividade criada com sucesso!");
      setNome("");
      setDescricao("");
      setPreco("");
      setDataInicio("");
      setDataFim("");
      setDestinoId("");
    } catch (error) {
      console.error("Erro ao criar atividade:", error);
      setMsg("Erro ao criar atividade.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Criar Atividade</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label><br />
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Descrição:</label><br />
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Preço:</label><br />
          <input
            type="number"
            step="0.01"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Data Início:</label><br />
          <input
            type="date"
            value={dataInicio}
            onChange={(e) => setDataInicio(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Data Fim:</label><br />
          <input
            type="date"
            value={dataFim}
            onChange={(e) => setDataFim(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Destino:</label><br />
          <select
            value={destinoId}
            onChange={(e) => setDestinoId(e.target.value)}
            required
          >
            <option value="">Selecione um destino</option>
            {destinos.map((destino) => (
              <option key={destino.id} value={destino.id}>
                {destino.nome}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Criando..." : "Criar Atividade"}
        </button>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
}
