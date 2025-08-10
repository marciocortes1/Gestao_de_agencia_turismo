import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DeletarAtividade() {
  const [atividades, setAtividades] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [msg, setMsg] = useState("");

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

  const handleDeletar = async (id) => {
    if (!window.confirm("Tem certeza que deseja deletar esta atividade?")) return;
    setLoadingId(id);
    setMsg("");

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:3001/atividades/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMsg("Atividade deletada com sucesso!");
      fetchAtividades();
    } catch (error) {
      console.error("Erro ao deletar atividade:", error);
      setMsg("Erro ao deletar atividade.");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Deletar Atividades</h2>
      {msg && <p>{msg}</p>}

      <ul>
        {atividades.map((atividade) => (
          <li key={atividade.id} style={{ marginBottom: 10 }}>
            <strong>{atividade.nome}</strong> — {atividade.descricao}
            <button
              onClick={() => handleDeletar(atividade.id)}
              disabled={loadingId === atividade.id}
              style={{ marginLeft: 10 }}
            >
              {loadingId === atividade.id ? "Deletando..." : "Deletar"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
