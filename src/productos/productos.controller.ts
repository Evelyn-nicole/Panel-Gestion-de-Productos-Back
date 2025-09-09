// Qué es: Controlador que define los endpoints HTTP REST para productos.
// Qué hace: Define rutas como GET /productos, GET /productos/:id, POST /productos, PUT /productos/:id, DELETE /productos/:id.
//Recibe las peticiones del cliente (por ejemplo, Angular).
// Llama a los métodos del servicio para realizar las operaciones.
// Devuelve respuestas HTTP adecuadas (datos o errores).
// Interacción: Es la puerta de entrada a la lógica del backend.

import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Producto } from './producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Controller('productos')
export class ProductosController {
  constructor(private productosService: ProductosService) {}


// POST /productos
  @Post()
  crear(@Body() productoDto: CreateProductoDto) {
    return this.productosService.crear(productoDto);
  }

  //GET /productos Lista todos los productos
  @Get()
  obtenerTodos() {
    return this.productosService.buscarTodos();
  }

  //GET /productos/:id
  @Get(':id')
  obtenerUno(@Param('id', ParseIntPipe) id: number) {
    return this.productosService.findOne(id);
  }

// PUT /productos/:id
  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() datos: UpdateProductoDto) {
    return this.productosService.actualizar(id, datos);
  }

// DELETE /productos/:id
  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.productosService.eliminar(id);
  }
}
