import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

// Middleware basado en Clases
@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers['authorization'];

    if (!token)
      return res
        .status(403)
        .json({ message: 'NO HAY TOKEN - No Autorizado - Middleware' });

    // Verificar el token
    console.log(`Usuario autenticado con el  token ${token} - Middleware`);

    next();
  }
}
