// Qué es: La entidad que representa la tabla productos en la base de datos.
// Qué hace: Define la estructura de los productos con sus campos (id, nombre, precio, stock), tipos de datos y decoradores de TypeORM para mapearla a la base de datos.
// Ejemplo: Cada instancia de Producto es una fila en la tabla.

import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ type: 'float', nullable: true })
  precio: number | null;

  @Column({ type: 'int', nullable: true })
  stock: number | null;
}
