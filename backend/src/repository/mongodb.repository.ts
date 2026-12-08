import { AppConfig } from '../app.config.provider';
import mongoose, { Mongoose } from 'mongoose';
import { AppRepository, FilmsRepository } from '../app.repository';
import debug from 'debug';
import { FilmsMongoDbRepository } from './films.mongodb.repository';
import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class MongoDbRepository implements AppRepository {
  private connection: Mongoose;

  films: FilmsRepository;

  constructor(@Inject('CONFIG') config: AppConfig) {
    (async () => {
      try {
        this.connection = await mongoose.connect(config.database.url);
        this.films = new FilmsMongoDbRepository(this.connection);
      } catch (e) {
        debug('mongo')('error while connecting to database', e);
      }
    })();
  }
}
