const express = require('express')
const router = express.Router()
const Atividade = require('../models/atividade')
const autenticarToken = require('../middlewares/auth')

router.get('/', async(req,res)=>{
    
    try {
        const atividades = await Atividade.findAll()
        res.status(200).json(atividades)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao buscar atividades turísticas !'})
    }
})

router.get('/:id', async (req,res)=>{
    try {
        const atividade = await Atividade.findByPk(req.params.id);
        if(!atividade){
            return res.status(404).json({erro: 'Atividade não encontrado!'})
        }
        res.json(atividade)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao buscar atividades!'})
    }
})

router.post('/', autenticarToken, async (req,res)=>{
    try {
     const novaAtividade = await Atividade.create(req.body)   
     res.status(201).json(novaAtividade)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao criar nova atividade turística!'})
    }
})

router.put('/:id', autenticarToken, async (req,res)=>{
    try {
        const atividade = await Atividade.findByPk(req.params.id)
        if(!atividade){
            return res.status(404).json({erro: 'Atividade não encontrado!'})
        }
        await atividade.update(req.body)
        res.json(atividade)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao atualizar atividade!'})
    }
})

router.delete('/:id', autenticarToken, async (req,res)=>{
    try {
        const atividade = await Atividade.findByPk(req.params.id)
        if(!atividade){
           return res.status(404).json({erro: 'Atividade não encontrado!'})
        }
        await atividade.destroy()
        res.json({message: 'Atividade deletada com sucesso!'})
    } catch (error) {
        res.status(500).json({erro: 'Erro ao deletar a atividade!'})
    }
})

module.exports = router