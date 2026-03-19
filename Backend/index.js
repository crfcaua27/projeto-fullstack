const express = require('express');
const sequelize = require('./database/db');
const cors = require('cors');
const livroControllers = require('./controllers/LivroControllers');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.use(['/livros', '/livros/'], livroControllers);

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Conexao com MySQL estabelecida!');

        await sequelize.sync();

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    } catch (error) {
        console.error('Erro ao iniciar o servidor:', error);
    }
}

startServer();