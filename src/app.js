// biome-ignore assist/source/organizeImports: <explanation>
import express from 'express';
import { resolve } from 'node:path';
import cors from 'cors';

import routes from './routes.js';
import fileRouteConfig from './config/fileRoutes.cjs';

import './database/index.js';

const app = express();
class App {
    constructor() {
        this.app = express();

        this.middlewares();
        this.routes();
    }

    middlewares() {
        this.app.use(cors());

        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));

        this.app.use('/product-files', fileRouteConfig);
        this.app.use('/category-files', fileRouteConfig);
    }

    routes() {
        this.app.use(routes);
    }
}

export default new App().app;