import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

// Midelware Individual:
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const date = new Date().toLocaleString();
    console.log(`[${date}] ${req.method} ${req.url}`);
    next();
  }
}

// Midelware Global:
// export function LoggerGlobal(req: Request, res: Response, next: NextFunction) {
//   const timestamp = new Date().toLocaleString();
//   console.log(`[${timestamp}] ${req.method} ${req.url}`);
//   next();
// }
