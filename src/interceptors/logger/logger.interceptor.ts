import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('Request/Solicitud Iniciada... - Interceptor');
    const start = Date.now();
    // Lo que hagamos antes de este return, se ejecutará antes de
    // que la solicitud llegue al controller/controlador
    return next.handle().pipe(
      tap(
        (data) =>
          console.log(
            `Request/Solicitud Completada en ${Date.now() - start}ms, ${JSON.stringify(data)} - Interceptor`,
          ), // registramos el tiempo de ejecución
      ),
    ); // regresa un observable
  }
}
