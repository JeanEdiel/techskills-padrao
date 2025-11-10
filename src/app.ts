import express, { Express } from 'express';
import { routes } from './routes/routes';
import cors from 'cors';

import { cid } from './middleware/cid.middleware';
import { log } from './middleware/log.middleware';
import { errorHandling } from './middleware/error-handling.middleware';

import swagger from 'swagger-ui-express';
import * as swaggerDocument from './docs/swagger.json';

const app: Express = express();

app.use(cid);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(log);

app.get('/swagger.json', (req, res) => res.send(swaggerDocument));

app.get('/health', (req, res) => {
    res.status(200).send('API está funcionando!');
});

app.use('/api-docs', swagger.serve, swagger.setup(null, {
    swaggerOptions: {
        url: '/swagger.json', // URL que o Swagger UI deve usar para buscar a documentação
    }
}));

// configuração das rotas
app.use(routes);

// Tratativa de erros da aplicação
app.use(errorHandling);

export { app };
