import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AtualizarAtividade() {
  const [atividades, setAtividades] = useState([]);
  const [atividadeSelecionada, setAtividadeSelecionada] = useState(null);
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    preco: "",
    data: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  // Buscar atividades no backend
  useEffect(() => {
    fetchAtividades();
  }, []);

  const fetchAtividades = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:3001/atividades", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAtividades(res.data);
    } catch (error) {
      console.error("Erro ao buscar atividades:", error);
    }
  };

  // Selecionar uma atividade
  const handleSelecionarAtividade = (atividade) => {
    setAtividadeSelecionada(atividade);
    setForm({
      nome: atividade.nome || "",
      descricao: atividade.descricao || "",
      preco: atividade.preco || "",
      data: atividade.data || "",
    });
    setMsg("");
  };

  // Atualizar inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submeter atualização
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!atividadeSelecionada) return;

    setLoading(true);
    setMsg("");

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:3001/atividades/${atividadeSelecionada.id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMsg("Atividade atualizada com sucesso!");
      fetchAtividades(); // Recarregar lista
      setAtividadeSelecionada(null);
      setForm({ nome: "", descricao: "", preco: "", data: "" });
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
                    atividadeSelecionada?.id === atividade.id
                      ? "bold"
                      : "normal",
                }}
                onClick={() => handleSelecionarAtividade(atividade)}
              >
                {atividade.nome} — {atividade.descricao}
              </li>
            ))}
          </ul>
        </div>

        {/* Formulário de atualização */}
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
                <label>Data:</label>
                <br />
                <input
                  type="date"
                  name="data"
                  value={form.data}
                  onChange={handleChange}
                  required
                />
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
