import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DeletarUsuario () {
    const [usuarios, setUsuarios] = useState([])
    const [loadingId, setLoadingId] = useState(null);
    const [msg, setMsg] = useState("");

    useEffect(() => {
    fetchUsuarios();
  }, []);

    const fetchUsuarios = async() =>{
        try {
            const token = localStorage.getItem('token');

            const res = await axios.get('http://localhost:3001/usuarios', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            });
                setUsuarios(res.data)
            } catch (error) {
                console.error("Erro ao buscar usuarios:", error);
            }  
    }
    
    const handleDeletar = async (id) => {
    if (!window.confirm("Tem certeza que deseja deletar este usuario?")) return;
    setLoadingId(id);
    setMsg("");

    try {
   
    const token = localStorage.getItem('token');

    await axios.delete(`http://localhost:3001/usuarios/${id}`, {
    headers: {
        Authorization: `Bearer ${token}`
    }
    });

      setMsg("Usuario deletado com sucesso!");
      fetchUsuarios();
    } catch (error) {
      console.error("Erro ao deletar usuario:", error);
      setMsg("Erro ao deletar usuario.");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Deletar Usuarios</h2>
      {msg && <p>{msg}</p>}

      <ul>
        {usuarios.map((usuario) => (
          <li key={usuario.id} style={{ marginBottom: 10 }}>
            <strong>{usuario.nome}</strong> — {usuario.email}
            <button
              onClick={() => handleDeletar(usuario.id)}
              disabled={loadingId === usuario.id}
              style={{ marginLeft: 10 }}
            >
              {loadingId === usuario.id ? "Deletando..." : "Deletar"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

}