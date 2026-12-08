import { GetFilmDTO, GetFilmsDTO, PostFilmDTO } from './films/dto/films.dto';

export interface AppRepository {
  films: FilmsRepository;
}

export interface FilmsRepository {
  findAll(): Promise<GetFilmsDTO>;

  findById(id: string): Promise<GetFilmDTO>;

  save(film: PostFilmDTO): Promise<string>;
}
