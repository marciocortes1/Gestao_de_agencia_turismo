import React, { useState } from "react";
import axios from "axios";

export default function CadastrarUsuario() {
  // Estados para armazenar os valores do formulário
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [loading, setLoading] = useState(false);

  // Função para enviar os dados ao backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");
    setSucesso("");
    setLoading(true);

    try {
      // Pega o token JWT do localStorage para autenticação
      const token = localStorage.getItem("token");

      // Envia a requisição POST para o backend com os dados do usuário
        await axios.post(
        "http://localhost:3001/usuarios", // ajuste a URL conforme seu backend
        {
          nome,
          email,
          telefone,
          senha, // envia a senha junto
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // envia o token no header
            "Content-Type": "application/json",
          },
        }
      );

      // Se tudo deu certo, exibe mensagem de sucesso e limpa o formulário
      setSucesso("Usuário cadastrado com sucesso!");
      setNome("");
      setEmail("");
      setTelefone("");
      setSenha("");
    } catch (error) {
      // Em caso de erro, exibe mensagem de erro
      console.error("Erro ao cadastrar usuário:", error);
      if (error.response && error.response.data && error.response.data.erro) {
        setErro(error.response.data.erro);
      } else {
        setErro("Erro ao cadastrar usuário.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Cadastrar Usuário</h2>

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
          <label>Email:</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Telefone:</label><br />
          <input
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Senha:</label><br />
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Cadastrando..." : "Cadastrar"}
        </button>
      </form>

      {/* Mensagens de erro e sucesso */}
      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}
    </div>
  );
}
