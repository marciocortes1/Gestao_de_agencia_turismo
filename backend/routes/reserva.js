const express = require('express')
const router = express.Router()
const Reserva = require('../models/reserva')
const Participantes = require('../models/participantes')
const Atividade = require('../models/atividade')
const autenticarToken = require('../middlewares/auth');
const Participante = require('../models/participantes');


router.use(autenticarToken)

router.get('/', async(req,res)=>{
    const reservas = await Reserva.findAll()
    try {
        const reservas = await Reserva.findAll()
        res.status(200).json(reservas)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao buscar reservas!'})
    }
})

router.get('/:id', async (req,res)=>{
    try {
        const reserva = await Reserva.findByPk(req.params.id);
        if(!reserva){
            return res.status(404).json({erro: 'Reserva não encontrada!'})
        }
        res.json(reserva)
    } catch (error) {
        res.status(500).json({erro: 'Erro ao buscar atividades!'})
    }
})

// rota para buscar participantes de uma reserva específica
router.get('/:reservaId/participantes', async (req, res) => {
  try {
    const reservaId = req.params.reservaId;
    console.log('Buscando participantes para reservaId:', reservaId);

    const participantes = await Participante.findAll({
      where: { reservaId: reservaId }
    });

    console.log('Participantes encontrados:', participantes.length);
    res.json(participantes);
  } catch (error) {
    console.error('Erro no servidor ao buscar participantes:', error);
    res.status(500).json({ erro: 'Erro ao buscar participantes da reserva', detalhes: error.message });
  }
});


router.post('/', async (req,res)=>{
    try {
        let { data, status, numParticipantes, notas, participantes, atividadeId } = req.body;
        const statusPermitidos = ['Confirmada','Pendente','Cancelada'];
        
        if(!statusPermitidos.includes(status)) {
            return res.status(400).json({erro: `Status inválido. Use apenas ${statusPermitidos.join(', ')}`});
        }

         const novaReserva = await Reserva.create({
            data,
            status,
            numParticipantes,
            notas,
            atividadeId
        });

        if (participantes && Array.isArray(participantes)) {
            for(p of participantes){
                await Participantes.create({
                    nome: p.nome,
                    idade: p.idade,
                    nacionalidade: p.nacionalidade,
                    reservaId: novaReserva.id
                })
            }
        }

       

        res.status(201).json(novaReserva);
    } catch (error) {
        console.error(error);
        res.status(500).json({erro: 'Erro ao criar nova reserva!'});
    }
});


router.put('/:id', async (req,res)=> {
    try {
        const reserva = await Reserva.findByPk(req.params.id);
        if (!reserva) {
            return res.status(404).json({ erro: 'Reserva não encontrada!' });
        }

        const { data, status, numParticipantes, notas, participantes, atividadeId } = req.body;

        const atividade = await Atividade.findByPk(atividadeId);
        if (!atividade) {
            return res.status(400).json({ error: 'atividadeId inválido. Atividade não encontrada.' });
        }

        await reserva.update({ data, status, numParticipantes, notas, atividadeId });

        if (participantes && participantes.length > 0) { //So executa o bloco de codigo se participantes existir e tiver pelo menos 1 item
            for (const participante of participantes) {
                const { id: participanteId, nome, idade, nacionalidade } = participante;

                if (participanteId) {
                    const participanteExistente = await Participantes.findByPk(participanteId);
                    if (participanteExistente && participanteExistente.reservaId === reserva.id) {
                        await participanteExistente.update({ nome, idade, nacionalidade });
                    }
                } else {
                    await Participantes.create({
                        nome,
                        idade,
                        nacionalidade,
                        reservaId: reserva.id
                    });
                }
            }
        }

        res.json({ mensagem: 'Reserva atualizada com sucesso!' });

    } catch (error) {
        console.error('Erro ao atualizar reserva:', error);
        res.status(500).json({ error: 'Erro ao atualizar reserva' });
    }
});

router.delete('/:id',async(req,res)=>{
    try {
        const reserva = await Reserva.findByPk(req.params.id)
        if(!reserva){
            return res.status(404).json({erro: 'Reserva nao encontrado!'})
        }
        await reserva.destroy()
        res.json({message: 'Reserva deletada com sucesso!'})
    } catch (error) {
        console.error('Erro:',error)
        res.status(500).json({erro: 'Erro ao deletar a reserva!'})
    }
})

module.exports = router

