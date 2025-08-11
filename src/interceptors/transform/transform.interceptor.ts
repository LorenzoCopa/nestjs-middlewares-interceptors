import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // Agregamos success y mostramos data (lo ingresado por el user) cuando se termine de ejecutar
    // el controlador
    return next.handle().pipe(map((data) => ({ success: true, data })));
  }
}
