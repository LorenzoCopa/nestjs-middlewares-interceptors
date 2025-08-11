import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthMiddleware } from './middlewares/auth/auth.middleware';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer.apply(AuthMiddleware).forRoutes('*'); // * es para todas las rutas
    //
    // consumer.apply(AuthMiddleware).forRoutes('/users', '/'); // Solo en los users y en la raiz
    //
    // Excepto para los usuarios
    consumer.apply(AuthMiddleware).exclude('/users').forRoutes({
      // path: '/users', // Indicamos el controller o endpoint
      path: '*', // Para todos los enpoints que sean GET
      method: RequestMethod.GET, // El tipo de Solicitud, en este caso GET, osea solo es para los GET
    });
    //foRoutes, es para definir que rutas van a ser afectadas por nuestro middleware
    //exclude, es para excluir rutas que no queramos que sean afectadas por el middleware
  }
}
