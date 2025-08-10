import api from 'api'

// Função assíncrona para fazer login enviando email e senha para o backend
export async function login(email,senha){
    const response = await api.post('/login', {email,senha}) // Faz uma requisição POST para o endpoint '/login', enviando email e senha no corpo da requisição
    return response.data // Retorna os dados da resposta, que normalmente incluem o token JWT
}