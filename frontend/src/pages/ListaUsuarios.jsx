import axios from 'axios'
import React, {useState, useEffect} from 'react'

export default function ListaUsuarios (){
    const [usuarios, setUsuarios] = useState([])

    const fetchUsuarios = async() =>{
        try {
             const token = localStorage.getItem('token'); // pega o token armazenado

            const res = await axios.get('http://localhost:3001/usuarios', {
            headers: {
                Authorization: `Bearer ${token}`,  // envia o token no header Authorization
            }
            });
            setUsuarios(res.data)
        } catch (error) {
            console.error("Erro ao buscar usuarios:", error);
        }
    }

     // Buscar usuários quando o componente carregar
    useEffect(() => {
        fetchUsuarios();
    }, []);

    return (
        <div>
      <h2>Lista de usuários</h2>
      {usuarios.map((usuario) => (
        <p key={usuario.id}>{usuario.nome} - {usuario.email}</p>
      ))}
    </div>
    );

}