import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable()
export class ErrorInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // MANEJO DE ERRORES

    return next
      .handle()
      .pipe(
        catchError((err) =>
          throwError(
            () =>
              new BadRequestException(
                'Algo salió mal - Interceptor manejo de errores',
              ),
          ),
        ),
      );
  }
}
