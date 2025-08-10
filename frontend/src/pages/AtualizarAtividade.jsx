import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AtualizarAtividade() {
  const [atividades, setAtividades] = useState([]);
  const [atividadeSelecionada, setAtividadeSelecionada] = useState(null);
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    preco: "",
    dataInicio: "",
    dataFim: "",
    destinoId: "",
  });
  const [destinos, setDestinos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  // Buscar atividades e destinos no backend ao carregar o componente
  useEffect(() => {
    fetchAtividades();
    fetchDestinos();
  }, []);

  const fetchAtividades = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3001/atividades", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAtividades(res.data);
    } catch (error) {
      console.error("Erro ao buscar atividades:", error);
    }
  };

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

  // Quando selecionar uma atividade da lista
  const handleSelecionarAtividade = (atividade) => {
    setAtividadeSelecionada(atividade);
    setForm({
      nome: atividade.nome || "",
      descricao: atividade.descricao || "",
      preco: atividade.preco || "",
      dataInicio: atividade.dataInicio ? atividade.dataInicio.slice(0, 10) : "",
      dataFim: atividade.dataFim ? atividade.dataFim.slice(0, 10) : "",
      destinoId: atividade.destinoId || "",
    });
    setMsg("");
  };

  // Atualizar campos do formulário
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submeter atualização da atividade
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!atividadeSelecionada) return;

    setLoading(true);
    setMsg("");

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:3001/atividades/${atividadeSelecionada.id}`,
        {
          nome: form.nome,
          descricao: form.descricao,
          preco: parseFloat(form.preco),
          dataInicio: form.dataInicio,
          dataFim: form.dataFim,
          destinoId: parseInt(form.destinoId),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMsg("Atividade atualizada com sucesso!");
      fetchAtividades();
      setAtividadeSelecionada(null);
      setForm({
        nome: "",
        descricao: "",
        preco: "",
        dataInicio: "",
        dataFim: "",
        destinoId: "",
      });
    } catch (error) {
      console.error("Erro ao atualizar atividade:", error);
      setMsg("Erro ao atualizar atividade.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Atualizar Atividade</h2>

      <div style={{ display: "flex", gap: 40 }}>
        {/* Lista de atividades */}
        <div style={{ flex: 1 }}>
          <h3>Atividades Cadastradas</h3>
          <ul>
            {atividades.map((atividade) => (
              <li
                key={atividade.id}
                style={{
                  cursor: "pointer",
                  marginBottom: 5,
                  fontWeight:
                    atividadeSelecionada?.id === atividade.id ? "bold" : "normal",
                }}
                onClick={() => handleSelecionarAtividade(atividade)}
              >
                {atividade.nome} — {atividade.descricao}
              </li>
            ))}
          </ul>
        </div>

        {/* Formulário para atualizar */}
        <div style={{ flex: 1 }}>
          {atividadeSelecionada ? (
            <form onSubmit={handleSubmit}>
              <div>
                <label>Nome:</label>
                <br />
                <input
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>Descrição:</label>
                <br />
                <textarea
                  name="descricao"
                  value={form.descricao}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>Preço:</label>
                <br />
                <input
                  type="number"
                  step="0.01"
                  name="preco"
                  value={form.preco}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>Data Início:</label>
                <br />
                <input
                  type="date"
                  name="dataInicio"
                  value={form.dataInicio}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>Data Fim:</label>
                <br />
                <input
                  type="date"
                  name="dataFim"
                  value={form.dataFim}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>Destino:</label>
                <br />
                <select
                  name="destinoId"
                  value={form.destinoId}
                  onChange={handleChange}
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
                {loading ? "Atualizando..." : "Atualizar"}
              </button>
              {msg && <p>{msg}</p>}
            </form>
          ) : (
            <p>Selecione uma atividade para atualizar</p>
          )}
        </div>
      </div>
    </div>
  );
}
