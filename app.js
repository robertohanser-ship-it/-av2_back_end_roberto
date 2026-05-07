const express = require('express');
const app = express();
app.use(express.json());

// Arrays simulando o banco de dados
let filmes = [
    { id: 1, titulo: "O Poderoso Chefão", genero: "Drama", ano: 1972, duracao: 175 },
    { id: 2, titulo: "Interestelar", genero: "Ficção Científica", ano: 2014, duracao: 169 },
    { id: 3, titulo: "Matrix", genero: "Ação", ano: 1999, duracao: 136 }
];

let usuarios = [
    { id: 1, nome: "João Silva", email: "joao@email.com", plano: "Premium" },
    { id: 2, nome: "Maria Santos", email: "maria@email.com", plano: "Básico" }
];

let favoritos = [
    { id: 1, id_usuario: 1, id_filme: 1 },
    { id: 2, id_usuario: 1, id_filme: 3 },
    { id: 3, id_usuario: 2, id_filme: 2 }
];

// Contadores para IDs únicos
let proximoIdFilme = 4;
let proximoIdUsuario = 3;
let proximoIdFavorito = 4;

// ============ ROTAS DE FILMES ============

app.get('/filmes', (req, res) => {
    res.json(filmes);
});

app.post('/filmes', (req, res) => {
    const { titulo, genero, ano, duracao } = req.body;
    
    const novoFilme = {
        id: proximoIdFilme++,
        titulo,
        genero,
        ano,
        duracao
    };
    
    filmes.push(novoFilme);
    res.json(novoFilme);
});

app.delete('/filmes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = filmes.findIndex(filme => filme.id === id);
    
    filmes.splice(index, 1);
    res.json({ mensagem: "Filme removido" });
});

// ============ ROTAS DE USUÁRIOS ============

app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

app.post('/usuarios', (req, res) => {
    const { nome, email, plano } = req.body;
    
    const novoUsuario = {
        id: proximoIdUsuario++,
        nome,
        email,
        plano
    };
    
    usuarios.push(novoUsuario);
    res.json(novoUsuario);
});

app.put('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, email, plano } = req.body;
    
    const usuario = usuarios.find(u => u.id === id);
    
    if (nome) usuario.nome = nome;
    if (email) usuario.email = email;
    if (plano) usuario.plano = plano;
    
    res.json(usuario);
});

// ============ ROTAS DE FAVORITOS ============

app.get('/favoritos', (req, res) => {
    res.json(favoritos);
});

app.post('/favoritos', (req, res) => {
    const { id_usuario, id_filme } = req.body;
    
    const novoFavorito = {
        id: proximoIdFavorito++,
        id_usuario,
        id_filme
    };
    
    favoritos.push(novoFavorito);
    res.json(novoFavorito);
});

app.get('/favoritos/usuario/:id_usuario', (req, res) => {
    const id_usuario = parseInt(req.params.id_usuario);
    
    const favoritosUsuario = favoritos.filter(f => f.id_usuario === id_usuario);
    
    res.json(favoritosUsuario);
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});