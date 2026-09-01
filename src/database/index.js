// biome-ignore assist/source/organizeImports: false positive
import { Sequelize } from "sequelize";
import mongoose from 'mongoose';
import databaseConfig from "../config/database.cjs";  
import User from "../app/models/User.js";
import Product from "../app/models/Product.js";
import Category from "../app/models/Category.js";

const models = [User, Product, Category];

class Database {
    constructor(){
        this.init();
        this.mongo();
    }

 init() {
    console.log('=== INICIANDO SEQUELIZE ===');

    console.time('Sequelize connection');
    this.connection = new Sequelize(databaseConfig);
    console.timeEnd('Sequelize connection');

    console.time('User.init');
    User.init(this.connection);
    console.timeEnd('User.init');

    console.time('Product.init');
    Product.init(this.connection);
    console.timeEnd('Product.init');

    console.time('Category.init');
    Category.init(this.connection);
    console.timeEnd('Category.init');

    console.log('=== INICIANDO ASSOCIATIONS ===');

    console.time('User.associate');
    User.associate && User.associate(this.connection.models);
    console.timeEnd('User.associate');

    console.time('Product.associate');
    Product.associate && Product.associate(this.connection.models);
    console.timeEnd('Product.associate');

    console.time('Category.associate');
    Category.associate && Category.associate(this.connection.models);
    console.timeEnd('Category.associate');

    console.log('=== SEQUELIZE FINALIZADO ===');
}
    


    mongo() {
        this.mongooseConnection = mongoose.connect(
            'mongodb://localhost:27017/devburguer',
        )

  }          
}

export default new Database()