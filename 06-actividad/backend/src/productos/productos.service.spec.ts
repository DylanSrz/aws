import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity.js';
import { ProductosService } from './productos.service.js';

describe('ProductosService', () => {
  let service: ProductosService;
  const repo = {
    create: vi.fn(),
    save: vi.fn(),
    find: vi.fn(),
    findOneBy: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  };

  beforeEach(async () => {
    vi.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        ProductosService,
        { provide: getRepositoryToken(Producto), useValue: repo },
      ],
    }).compile();
    service = moduleRef.get(ProductosService);
  });

  it('crea un producto', async () => {
    const dto = { nombre: 'Mouse', precio: 45000 };
    repo.create.mockReturnValue(dto);
    repo.save.mockResolvedValue({ id: 1, ...dto });

    await expect(service.create(dto)).resolves.toMatchObject({ id: 1 });
    expect(repo.save).toHaveBeenCalledWith(dto);
  });

  it('lanza 404 si el producto no existe', async () => {
    repo.findOneBy.mockResolvedValue(null);
    await expect(service.findOne(99)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('actualiza con un solo UPDATE y devuelve el producto', async () => {
    repo.update.mockResolvedValue({ affected: 1 });
    repo.findOneBy.mockResolvedValue({ id: 1, stock: 5 });

    await expect(service.update(1, { stock: 5 })).resolves.toEqual({
      id: 1,
      stock: 5,
    });
    expect(repo.update).toHaveBeenCalledWith({ id: 1 }, { stock: 5 });
  });

  it('lanza 404 al actualizar un producto que no existe', async () => {
    repo.update.mockResolvedValue({ affected: 0 });
    await expect(service.update(99, { stock: 1 })).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('lanza 404 al borrar un producto que no existe', async () => {
    repo.delete.mockResolvedValue({ affected: 0 });
    await expect(service.remove(99)).rejects.toBeInstanceOf(NotFoundException);
  });
});
