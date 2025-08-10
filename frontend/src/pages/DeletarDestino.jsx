import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DeletarDestino() {
  const [destinos, setDestinos] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetchDestinos();
  }, []);

  const fetchDestinos = async () => {
    try {
      const res = await axios.get("http://localhost:3001/destinos");
      setDestinos(res.data);
    } catch (error) {
      console.error("Erro ao buscar destinos:", error);
    }
  };

  const handleDeletar = async (id) => {
    if (!window.confirm("Tem certeza que deseja deletar este destino?")) return;
    setLoadingId(id);
    setMsg("");

    try {
    //   await axios.delete(`http://localhost:3001/destinos/${id}`);
    const token = localStorage.getItem('token');

    await axios.delete(`http://localhost:3001/destinos/${id}`, {
    headers: {
        Authorization: `Bearer ${token}`
    }
    });

      setMsg("Destino deletado com sucesso!");
      fetchDestinos();
    } catch (error) {
      console.error("Erro ao deletar destino:", error);
      setMsg("Erro ao deletar destino.");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Deletar Destinos</h2>
      {msg && <p>{msg}</p>}

      <ul>
        {destinos.map((destino) => (
          <li key={destino.id} style={{ marginBottom: 10 }}>
            <strong>{destino.nome}</strong> — {destino.localizacao}
            <button
              onClick={() => handleDeletar(destino.id)}
              disabled={loadingId === destino.id}
              style={{ marginLeft: 10 }}
            >
              {loadingId === destino.id ? "Deletando..." : "Deletar"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
