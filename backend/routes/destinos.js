const express = require('express')
const multer = require('multer')
const Destino = require('../models/destino')
const router = express.Router()
const path = require('path')
const { error } = require('console')
const autenticarToken = require('../middlewares/auth')

const storage = multer.diskStorage({
    // Configuracao de armazenamento de imagens usando Multer
    destination: (req,file,cb) =>{
        cb(null, 'uploads/') //significa: sem erro (null), e usa essa pasta.
    },
    // Define o nome do arquivo salvo no servidor
    filename: (req,file,cb)=>{
        const nomeArquivo = Date.now()+path.extname(file.originalname)
        cb(null, nomeArquivo)
    }
}) 

const upload = multer({
    storage: storage,
    fileFilter: (req,file,cb)=>{
        const tiposPermitidos = /jpeg|png|jpg/;
        const extname = tiposPermitidos.test(path.extname(file.originalname).toLowerCase())  // Verifica se a extensão do arquivo é válida (ex: .jpg)
        const mimetype = tiposPermitidos.test(file.mimetype) // Verifica se o tipo MIME do arquivo é válido (ex: image/jpeg)
        if (mimetype && extname) return cb(null, true) // Se ambos forem válidos, permite o upload
        cb(new Error('Apenas imagens .jpg, .jpeg e .png são permitidas.'));
    }
});

router.post('/', autenticarToken, upload.single('imagem'), async(req,res) =>{
    try {
        const {nome,descricao,localizacao} = req.body
        // Verifica se um arquivo foi enviado na requisição (usando multer)
        // Se sim, armazena o nome do arquivo enviado (filename)
        // Caso contrário, define como null (nenhuma imagem enviada)
        const imagem = req.file ? req.file.filename: null;
        if (!imagem){
           return res.status(400).json({erro: 'Imagem obrigatoria!'})
        }
        const novoDestino = await Destino.create({
            nome,
            descricao,
            imagem,
            localizacao
        });
        res.status(201).json(novoDestino)
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar destino turístico.' });
    }
});

router.get('/', async(req,res)=>{
    try {
        const destinos = await Destino.findAll();
        res.status(200).json(destinos)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao buscar destinos!'})
    }
});

router.get('/:id', async(req,res)=>{
    try {
        const destino = await Destino.findByPk(req.params.id)
        if (!destino){
            return res.status(404).json({erro: 'Destino não encontrado!'})
        }
        res.status(200).json(destino)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao encontrar destino!'})
    }
})

router.put('/:id', autenticarToken, upload.single('imagem'), async(req,res)=>{
    try {
        const destino = await Destino.findByPk(req.params.id)
        if (!destino){
            return res.status(404).json({erro: 'Destino não encontrado !'})
        }

        const {nome,descricao,localizacao} = req.body
        // Verifica se foi enviada uma nova imagem no request.
        // Se sim, usa o nome do novo arquivo salvo no servidor.
        // Caso contrário, mantém a imagem já existente no banco de dados.
        const imagem = req.file ? req.file.filename: destino.imagem
        await destino.update({nome,descricao,imagem,localizacao})
        res.json(destino)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao atualizar destino!'})
    }
})

router.delete('/:id', autenticarToken, async(req,res)=>{
    try {
        const destino = await Destino.findByPk(req.params.id)
        if(!destino){
            return res.status(404).json({erro: 'Destino não encontrado!'})
        }
        await destino.destroy()
        res.json({message: 'Destino deletado com sucesso!'})
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao excluir destino.' })
    }
})

module.exports = router;