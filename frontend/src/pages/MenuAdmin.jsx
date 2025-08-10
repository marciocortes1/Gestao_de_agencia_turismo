import React from 'react';
import { Link } from 'react-router-dom';

export default function MenuPage() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Menu Principal</h1>
      <nav>
        <ul>
          <li><Link to="/destinos">Cadastrar novos destinos turísticos</Link></li>
          <li><Link to="/atualizar-destino">Atualizar destinos turísticos</Link></li>
          <li><Link to="/deletar-destino">Deletar destino turístico</Link></li>
          <li><Link to="/usuarioslist">Listar usuarios</Link></li>
          <li><Link to="/deletar-usuario">Deletar usuarios</Link></li>
          <li><Link to="/atualizar-usuario">Atualizar usuarios</Link></li>
          <li><Link to="/criar-reserva">Criar reserva</Link></li>
          <li><Link to="/reservalist">Listar reservas</Link></li>
          <li><Link to="/criar-atividade">Criar atividades</Link></li>
          <li><Link to="/atividadeslist">Listar atividades turisticas</Link></li>
          <li><Link to="/atualizar-atividades">Atualizar atividades turísticas</Link></li>
          <li><Link to="/deletar-atividades">Deletar atividades turísticas</Link></li>
        </ul>
      </nav>
    </div>
  );
}
