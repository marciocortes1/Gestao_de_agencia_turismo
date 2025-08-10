const express = require('express')
const router = express.Router() // Cria um roteador Express para definir rotas especificas de usuarios
const Usuario = require('../models/usuario')
const autenticarToken = require('../middlewares/auth');



router.get('/', autenticarToken,async (req,res)=>{
    try {
        const usuarios = await Usuario.findAll(); 
        res.status(200).json(usuarios)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao buscar usuários'})
    }
})

// Protege essa rota, só acessa com token válido
router.get('/perfil', autenticarToken, async (req, res) => {
  // aqui pode acessar req.user para info do usuário do token
  res.json({ mensagem: `Olá, usuário ${req.user.id}` });
});

router.get('/:id', autenticarToken, async (req,res)=>{
    try {
        const usuario = await Usuario.findByPk(req.params.id); // Busca um usuario especifico no banco de dados com base no ID fornecido na URL
        if(!usuario){
            return res.status(404).json({erro: 'Usuário não encontrado!'})
        }
        res.json(usuario)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao buscar usuários'})
    }
})

router.post('/', async (req,res)=>{
    try {
     const novoUsuario = await Usuario.create(req.body)   
     res.status(201).json(novoUsuario)
    } catch (error) {
        console.error(error)
        res.status(500).json({erro: 'Erro ao criar novo usuário!'})
    }
})

router.put('/:id', autenticarToken, async (req,res)=>{
    try {
        const usuario = await Usuario.findByPk(req.params.id)
        if(!usuario){
            return res.status(404).json({erro: 'Usuário não encontrado!'})
        }
        await usuario.update(req.body)
        res.json(usuario)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao atualizar usuário!'})
    }
})

router.delete('/:id', autenticarToken, async (req,res)=>{
    try {
        const usuario = await Usuario.findByPk(req.params.id)
        if(!usuario){
           return res.status(404).json({erro: 'Usuário não encontrado!'})
        }
        await usuario.destroy()
        res.json({message: 'Usuário deletado com sucesso!'})
    } catch (error) {
        res.status(500).json({erro: 'Erro ao deletar o usuário!'})
    }
})

module.exports = router;