// import React, { createContext, useState, useEffect } from 'react';

// export const AuthContext = createContext();

// export function AuthProvider({ children }) {
//     // Cria uma variável de estado chamada "token"
//   // Inicializa com o valor do token que pode estar salvo no localStorage ou com string vazia
//   const [token, setToken] = useState(localStorage.getItem('token') || '');

//   useEffect(() => { // useEffect é um efeito colateral que será executado toda vez que o "token" mudar
//     if (token) {
//       localStorage.setItem('token', token); // Se existir token, salva ele no localStorage do navegador (para persistir entre recarregamentos)
//     } else {
//       localStorage.removeItem('token');
//     }
//   }, [token]); // O array [token] faz o useEffect rodar sempre que o token mudar


//   // Retorna um provedor de contexto (AuthContext.Provider)
//   // que disponibiliza o valor { token, setToken } para todos os componentes filhos (children)
//   return (
//     <AuthContext.Provider value={{ token, setToken }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }
import React, { createContext, useState, useEffect } from 'react';
import { setAuthToken } from '../services/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      setAuthToken(token);  // seta token no axios
    } else {
      localStorage.removeItem('token');
      setAuthToken(null);
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
}

