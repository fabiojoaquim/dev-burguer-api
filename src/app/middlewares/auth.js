import jwt from 'jsonwebtoken';
import authConfig from '../../config/auth.js';

const authMiddleware = (request, response, next) => {
    const authToken = request.headers.authorization;

    console.log('URL:', request.method, request.originalUrl);
    console.log('Headers:', request.headers);
    console.log('Authorization:', request.headers.authorization);

    if (!authToken) {
        return response.status(401).json({ error: 'Token not provided' });
    }

    const token = authToken.split(' ')[1];

    try {
        jwt.verify(token, authConfig.secret, (error, decoded) => {
            if (error) {
                throw Error()
            }

            request.userId = decoded.id;
            request.userName = decoded.name;
            request.userIsAdmin = decoded.admin;

        });
    } catch (_error) {
        return response.status(401).json({ error: 'Token invalid' });
    }
    return next();
}

export default authMiddleware;