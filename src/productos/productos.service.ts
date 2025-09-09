//Qué es: Servicio donde implementamos la lógica de negocio para productos.
// Qué hace: Consulta productos (todos o por ID)., Crea nuevos productos., Actualiza productos existentes.,
//           Elimina productos por ID.,  Maneja validaciones internas, por ejemplo, lanzar excepción si no encuentra un producto.
// Interacción: Usa producto.entity.ts y el repositorio TypeORM para acceder a la base de datos.


import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';

@Injectable()
export class ProductosService {
    constructor(
        @InjectRepository(Producto)
        private readonly productoRepo: Repository<Producto>,
    ) { }

    async findOne(id: number): Promise<Producto> {
        const producto = await this.productoRepo.findOneBy({ id });
        if (!producto) {
            throw new NotFoundException(`Producto con ID ${id} no encontrado`);
        }
        return producto;
    }

    async crear(productoDto: CreateProductoDto): Promise<Producto> {
        return this.productoRepo.save(productoDto);
    }


    async buscarTodos(): Promise<Producto[]> {
        return this.productoRepo.find();
    }

    async actualizar(id: number, datos: Partial<Producto>): Promise<Producto> {
        await this.productoRepo.update(id, datos);
        const productoActualizado = await this.productoRepo.findOneBy({ id });
        if (!productoActualizado) {
            throw new NotFoundException(`Producto con ID ${id} no encontrado`);
        }
        return productoActualizado;
    }


    async eliminar(id: number): Promise<void> {
        await this.productoRepo.delete(id);
    }
}
