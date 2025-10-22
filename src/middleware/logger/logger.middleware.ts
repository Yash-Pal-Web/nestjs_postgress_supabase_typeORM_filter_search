import { Injectable, NestMiddleware } from '@nestjs/common';

// generate middleware:-> nest g middleware middleware/logger
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction){
    console.log(`[${req.method}] - [${req.originalUrl}]`)
    next();
  }
}
