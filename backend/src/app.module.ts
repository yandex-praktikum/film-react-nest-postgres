import { Module } from '@nestjs/common';
import { FilmsService } from './films/films.service';
import { configProvider } from './app.config.provider';
import { FilmsController } from './films/films.controller';
import { OrderController } from './order/order.controller';
import { OrderService } from './order/order.service';
import { ServeStaticModule } from '@nestjs/serve-static';
import * as path from 'node:path';
import { JoiPipeModule } from 'nestjs-joi';
import { ConfigModule } from '@nestjs/config';
import { MongoDbRepository } from './repository/mongodb.repository';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ServeStaticModule.forRoot({
      rootPath: path.join(process.cwd(), 'public'),
    }),
    JoiPipeModule,
  ],
  controllers: [FilmsController, OrderController],
  providers: [
    configProvider,
    { provide: 'REPOSITORY', useClass: MongoDbRepository },
    FilmsService,
    OrderService,
  ],
})
export class AppModule {}
