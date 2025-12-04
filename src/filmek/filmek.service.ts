import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFilmekDto } from './dto/create-filmek.dto';
import { UpdateFilmekDto } from './dto/update-filmek.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class FilmekService {
  constructor(private prisma: PrismaService) {}
  async create(createFilmekDto: CreateFilmekDto) {
    return await this.prisma.filmek.create({
      data: createFilmekDto,
    });
  }

  async findAll() {
    return await this.prisma.filmek.findMany();
  }

  async findOne(id: number) {
    const filmek = await this.prisma.filmek.findUnique({
      where: { id },
    });
    if (!filmek) {
      throw new NotFoundException(`Filmek with ID ${id} not found`);
    }
    return filmek;
  }

  async update(id: number, updateFilmekDto: UpdateFilmekDto) {
    await this.findOne(id);

    return await this.prisma.filmek.update({
      where: { id },
      data: updateFilmekDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return await this.prisma.filmek.delete({
      where: { id },
    });
  }

  getBasicData() {
  return[{
    id: 1,
    title: 'Inception',
  }]
  }
}
