import { Router } from "express";
import User from "./app/models/User.js";
import { v4 } from "uuid";

const routes = new Router();

routes.get('/', async (req, res) => {
  try {
    const user = {
      id: v4(),
      name: 'John Doe',
      email: `${v4()}@example.com`,
      password_hash: '123456',
      admin: false
    };

    const createdUser = await User.create(user);

    return res.status(201).json(createdUser);

  } catch (error) {
    console.log(error);
    return res.status(500).json(error.message);
  }
});

export default routes;