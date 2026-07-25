
import * as Yup from 'yup';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import authConfig from '../../config/auth.js';

class SessionController {
    async store(request, response) {
        const schema = Yup.object({
            email: Yup.string().email().required(),
            password: Yup.string().min(6).required()
        });

        const isValid = await schema.isValid(request.body, { strict: true });

        const emailOrPasswordIncorrect = () => {
            return response
                .status(400)
                .json({ error: "Email or password is invalid" });

        }


        if (!isValid) {
            return emailOrPasswordIncorrect();
        }

        const { email, password } = request.body;

        const exisLingUser = await User.findOne({
            where: {
                email,
            }
        })

        if (!exisLingUser) {
            return emailOrPasswordIncorrect();
        }

        const isPasswordCorrect = await bcrypt.compare(password, exisLingUser.password_hash);

        if (!isPasswordCorrect) {
            return emailOrPasswordIncorrect();
        }

        const token = jwt.sign(
            { 
                id: exisLingUser.id, 
                admin: exisLingUser.admin, 
                name: exisLingUser.name 
            }, 
            authConfig.secret, 
            {
            expiresIn: authConfig.expiresIn,
        }
    );

    return response.status(200).json({
            id: exisLingUser.id,
            name: exisLingUser.name,
            email: exisLingUser.email,
            admin: exisLingUser.admin,
            token
        });
    }
}

export default new SessionController();