const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/usuario')

require('dotenv').config()

const login = async (req,res) =>{
    const {email,senha} = req.body

    try {
        const usuario = await Usuario.findOne({where: {email}})
        if(!usuario){
           return res.status(404).json({erro: 'Usuario nao encontrado!'})
        }

        const senhaValida = await bcrypt.compare(senha,usuario.senha)

        if (!senhaValida) {
            return res.status(401).json({ message: 'Senha incorreta' });
        }

        //Gera o token JWT
        const token = jwt.sign(
            {id: usuario.id, email: usuario.email},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        );

        res.json({
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        })

    } catch (error) {
        console.error('Erro ao fazer login:', error);
        res.status(500).json({ message: 'Erro no servidor' });
    }
}

module.exports = login