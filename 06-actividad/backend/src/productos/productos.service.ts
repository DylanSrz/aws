import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductoDto } from './dto/create-producto.dto.js';
import { UpdateProductoDto } from './dto/update-producto.dto.js';
import { Producto } from './entities/producto.entity.js';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productos: Repository<Producto>,
  ) {}

  create(dto: CreateProductoDto): Promise<Producto> {
    return this.productos.save(this.productos.create(dto));
  }

  findAll(): Promise<Producto[]> {
    return this.productos.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Producto> {
    const producto = await this.productos.findOneBy({ id });
    if (!producto) {
      throw new NotFoundException(`Producto ${id} no encontrado`);
    }
    return producto;
  }

  async update(id: number, dto: UpdateProductoDto): Promise<Producto> {
    if (Object.keys(dto).length > 0) {
      // Un solo UPDATE ... WHERE id = :id (no se lee y se vuelve a guardar,
      // para no "revivir" un producto borrado al mismo tiempo).
      const result = await this.productos.update({ id }, dto);
      if (!result.affected) {
        throw new NotFoundException(`Producto ${id} no encontrado`);
      }
    }
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.productos.delete({ id });
    if (!result.affected) {
      throw new NotFoundException(`Producto ${id} no encontrado`);
    }
  }
}
