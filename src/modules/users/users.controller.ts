import { Controller, Get, Post, UseInterceptors } from '@nestjs/common';
import { CacheInterceptor } from 'src/interceptors/cache/cache.interceptor';
import { ErrorInterceptor } from 'src/interceptors/error/error.interceptor';

@Controller('users')
// @UseInterceptors(LoggerInterceptor) // Interceptor se aplica a todos los puntos finales de este controller/controlador
export class UsersController {
  @Get()
  // @UseInterceptors(LoggerInterceptor) // Interceptor se aplica solo a este endpoint
  // @UseInterceptors(TransformInterceptor)
  @UseInterceptors(CacheInterceptor)
  getUsers() {
    return [{ id: 1, name: 'Lorenzo' }];
  }

  // Si probamos este endpoint no tendrá el interceptor
  @Post()
  @UseInterceptors(ErrorInterceptor)
  createUser() {
    throw new Error('Error simple, que solo se ve en consola');
  }
}
