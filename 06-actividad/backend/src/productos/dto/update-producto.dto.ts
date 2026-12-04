import { PartialType } from '@nestjs/swagger';
import { CreateProductoDto } from './create-producto.dto.js';

// Todos los campos de CreateProductoDto, pero opcionales (para PATCH).
export class UpdateProductoDto extends PartialType(CreateProductoDto) {}
