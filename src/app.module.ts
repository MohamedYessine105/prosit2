import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { OptionsModule } from './options/options.module';
import { LoggerMiddleware } from './logger/logger.middleware';
import { MongooseModule } from '@nestjs/mongoose';
@Module({
  imports: [UserModule, OptionsModule, MongooseModule.forRoot('mongodb://localhost/universite')],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // all routes
    consumer.apply(LoggerMiddleware).forRoutes('*'); 
  }
}
