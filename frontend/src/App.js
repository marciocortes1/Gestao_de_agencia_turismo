import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import MenuPage from './pages/Menu';  // importe aqui
import DestinosPage from './pages/DestinosPage';
import AtualizarDestino from './pages/AtualizarDestino';
import DeletarDestino from './pages/DeletarDestino';
import CadastrarUsuario from './pages/CadastrarUsuario'
import MenuAdmin from './pages/MenuAdmin'
import ListaUsuarios from './pages/ListaUsuarios'
import DeletarUsuario from './pages/DeletarUsuario'
import AtualizarUsuario from './pages/AtualizarUsuario'
import CriarReserva from './pages/CriarReserva'
import ListarAtividades from './pages/ListarAtividades'
import CriarAtividade from './pages/CriarAtividade'
import AtualizarAtividade from './pages/AtualizarAtividade'
import DeletarAtividade from './pages/DeletarAtividade'
import ListarReserva from './pages/ListarReserva'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/menu" element={<MenuPage />} />  {/* rota menu */}
        <Route path="/destinos" element={<DestinosPage />} />
        <Route path="/atualizar-destino" element={<AtualizarDestino />} />
        <Route path="/deletar-destino" element={<DeletarDestino />} />
        <Route path='cadastrar-usuario' element={<CadastrarUsuario/>}/>
        <Route path='/menuadmin' element={<MenuAdmin/>}/>
        <Route path='/usuarioslist' element={<ListaUsuarios/>}/>
        <Route path='/deletar-usuario' element={<DeletarUsuario/>}/>
        <Route path='/atualizar-usuario' element={<AtualizarUsuario/>}/>
        <Route path='/criar-reserva' element={<CriarReserva/>}/>
        <Route path='/atividadeslist' element={<ListarAtividades/>}/>
        <Route path='/criar-atividade' element={<CriarAtividade/>}/>
        <Route path='/atualizar-atividades' element={<AtualizarAtividade/>}/>
        <Route path='/deletar-atividades' element={<DeletarAtividade/>}/>
        <Route path='/reservalist' element={<ListarReserva/>}/>
      </Routes>
    </Router>
  );
}

export default App;
