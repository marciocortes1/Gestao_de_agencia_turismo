import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DestinosPage() {
  const [destinos, setDestinos] = useState([]);
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    localizacao: "",
    imagem: null
  });

  const [loading, setLoading] = useState(false);

  // Buscar lista de destinos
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

  // Manipular mudança nos inputs de texto
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Manipular upload de imagem
  const handleFileChange = (e) => {
    setForm({ ...form, imagem: e.target.files[0] });
  };

  // Enviar novo destino
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

try {
    const token = localStorage.getItem('token'); // pegar token do localStorage

    const formData = new FormData();
    formData.append("nome", form.nome);
    formData.append("descricao", form.descricao);
    formData.append("localizacao", form.localizacao);
    formData.append("imagem", form.imagem);

    await axios.post("http://localhost:3001/destinos", formData, {
      headers: { 
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`  // envia token JWT no cabeçalho
      }
    });

    setForm({ nome: "", descricao: "", localizacao: "", imagem: null });
    fetchDestinos(); // atualizar lista
  } catch (error) {
    console.error("Erro ao criar destino:", error);
  } finally {
    setLoading(false);
  }
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>Destinos Turísticos</h1>

      {/* Formulário */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
          required
        />
        <br />
        <textarea
          name="descricao"
          placeholder="Descrição"
          value={form.descricao}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="text"
          name="localizacao"
          placeholder="Localização"
          value={form.localizacao}
          onChange={handleChange}
          required
        />
        <br />
        <input type="file" accept="image/*" onChange={handleFileChange} />
        <br />
        <button type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Adicionar Destino"}
        </button>
      </form>

      {/* Lista de destinos */}
      <h2>Lista de destinos turísticos</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {destinos.map((destino) => (
          <div
            key={destino.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "250px",
              textAlign: "center"
            }}
          >
            {destino.imagem && (
              <img
                src={`http://localhost:3001/uploads/${destino.imagem}`}
                alt={destino.nome}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
            )}
            <p>Id: {destino.id}</p>
            <h3>{destino.nome}</h3>
            <p>{destino.descricao}</p>
            <small>{destino.localizacao}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
