const jwt = require('jsonwebtoken');

function autenticarToken(req, res, next) { // Função middleware para autenticar o token enviado pelo cliente

  const authHeader = req.headers['authorization']; // Pega o valor do cabeçalho "Authorization" enviado pelo cliente, no formato: "Bearer token_aqui"
  const token = authHeader && authHeader.split(' ')[1];  // Se existir o cabeçalho, separa o texto pelo espaço e pega a segunda parte (o token)
  // Ex: "Bearer abc123" => ['Bearer', 'abc123'] => pega 'abc123'

  if (!token) return res.status(401).json({ erro: 'Token não fornecido' });

  if (token === 'fake-admin-token') {
    // Se for token fake, considera admin autorizado
    req.user = { role: 'admin', email: 'admin@admin' }; 
    return next();
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => { // Verifica se o token é válido e foi assinado com a chave secreta correta
  // process.env.JWT_SECRET é a chave usada para assinar e validar o token
    if (err) return res.status(403).json({ erro: 'Token inválido' });
    req.user = user; // salva o payload do token no req para usar depois
    next();
  });
}

module.exports = autenticarToken;
