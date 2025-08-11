import { NextFunction, Request, Response } from 'express';

// Middleware Funcional -- aplicado de forma global
export function loggerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log(`Solicitud entrante: ${req.method} -- ${req.url} - Middleware`);
  next();
}
