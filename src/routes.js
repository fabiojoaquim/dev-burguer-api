// biome-ignore assist/source/organizeImports: <explanation>
import { Router } from "express";
import SessionController from "./app/controllers/SessionController.js";
import UserController from "./app/controllers/UserController.js";
import ProductsController from "./app/controllers/ProductController.js";
import multer from "multer";
import multerConfig from "./config/multer.cjs";
import CategoryController from "./app/controllers/CategoryController.js";

const routes = new Router();

const upload = multer(multerConfig);

routes.post('/users', UserController.store);
routes.post('/session', SessionController.store);

//routes.use(authMiddleware);
routes.post('/products', upload.single('file'), ProductsController.store);
routes.get("/products", ProductsController.index);

routes.post('/categories', CategoryController.store);
routes.get("/categories", CategoryController.index);

export default routes;