//Qué es: Módulo que agrupa el controlador, servicio y la entidad.
// Qué hace: Importa TypeOrmModule.forFeature([Producto]) para registrar la entidad en el contexto TypeORM.
// Declara el ProductosController y ProductosService para que Nest pueda usarlos.
// Facilita la organización y escalabilidad del backend.
// Interacción: Es importado por el AppModule para incluir el módulo productos en la app.

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Producto } from './producto.entity';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Producto])],
  providers: [ProductosService],
  controllers: [ProductosController],
})
export class ProductosModule {}
