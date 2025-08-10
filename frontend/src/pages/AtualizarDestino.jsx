import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AtualizarDestino() {
  const [destinos, setDestinos] = useState([]);
  const [destinoSelecionado, setDestinoSelecionado] = useState(null);
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    localizacao: ""
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  // Buscar destinos no backend
  useEffect(() => {
    fetchDestinos();
  }, []);

  const fetchDestinos = async () => {
    try {
      // Aqui busca todos os destinos para mostrar na lista
      const res = await axios.get("http://localhost:3001/destinos");
      setDestinos(res.data);
    } catch (error) {
      console.error("Erro ao buscar destinos:", error);
    }
  };

  // Quando escolher destino na lista
  const handleSelecionarDestino = (destino) => {
    setDestinoSelecionado(destino);
    setForm({
      nome: destino.nome,
      descricao: destino.descricao,
      localizacao: destino.localizacao,
    });
    setMsg("");
  };

  // Atualizar inputs do formulário
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submeter atualização
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!destinoSelecionado) return;

    setLoading(true);
    setMsg("");

    try {
      // Pega o token salvo no localStorage (após login)
      const token = localStorage.getItem('token');

      // Faz a requisição PUT para atualizar destino, enviando o token no header Authorization
      await axios.put(
        `http://localhost:3001/destinos/${destinoSelecionado.id}`, 
            form,
            {
            headers: {
                Authorization: `Bearer ${token}` // Aqui é a chave para autorizar a requisição
            }
            }
      );

      setMsg("Destino atualizado com sucesso!");
      fetchDestinos(); // Atualizar lista
      setDestinoSelecionado(null);
      setForm({ nome: "", descricao: "", localizacao: "" });
    } catch (error) {
      console.error("Erro ao atualizar destino:", error);
      setMsg("Erro ao atualizar destino.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Atualizar Destino</h2>

      <div style={{ display: "flex", gap: 40 }}>
        {/* Lista de destinos */}
        <div style={{ flex: 1 }}>
          <h3>Destinos Criados</h3>
          <ul>
            {destinos.map((destino) => (
              <li
                key={destino.id}
                style={{ cursor: "pointer", marginBottom: 5, fontWeight: destinoSelecionado?.id === destino.id ? "bold" : "normal" }}
                onClick={() => handleSelecionarDestino(destino)}
              >
                {destino.nome}
              </li>
            ))}
          </ul>
        </div>

        {/* Formulário para atualizar */}
        <div style={{ flex: 1 }}>
          {destinoSelecionado ? (
            <form onSubmit={handleSubmit}>
              <div>
                <label>Nome:</label><br />
                <input name="nome" value={form.nome} onChange={handleChange} required />
              </div>
              <div>
                <label>Descrição:</label><br />
                <textarea name="descricao" value={form.descricao} onChange={handleChange} required />
              </div>
              <div>
                <label>Localização:</label><br />
                <input name="localizacao" value={form.localizacao} onChange={handleChange} required />
              </div>
              <button type="submit" disabled={loading}>
                {loading ? "Atualizando..." : "Atualizar"}
              </button>
              {msg && <p>{msg}</p>}
            </form>
          ) : (
            <p>Selecione um destino para atualizar</p>
          )}
        </div>
      </div>
    </div>
  );
}
