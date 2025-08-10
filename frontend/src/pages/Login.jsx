
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  // IMPORTAR
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  
  const navigate = useNavigate();  // CRIAR NAVIGATE

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setSucesso('');

    try {

      if(email === 'admin@admin' && senha === 'admin') {
      // Login admin fake:
      localStorage.setItem('token', 'fake-admin-token');  // token fake
      navigate('/menuadmin');  // leva para menu admin
      return;
    }

      const response = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.erro || 'Falha no login');
      }

      const data = await response.json();
      localStorage.setItem('token', data.token);
      setSucesso('Login realizado com sucesso!');

      navigate('/menu');  // REDIRECIONA para menu após login

    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label><br />
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Senha:</label><br />
          <input
            type="password"
            value={senha}
            onChange={e => setSenha(e.target.value)}
            required
          />
        </div>
        <button type="submit">Entrar</button>
      </form>
      <li><Link to="/cadastrar-usuario">Cadastre-se aqui</Link></li>
      {erro && <p style={{ color: 'red' }}>{erro}</p>}
      {sucesso && <p style={{ color: 'green' }}>{sucesso}</p>}
    </div>
  );
}
