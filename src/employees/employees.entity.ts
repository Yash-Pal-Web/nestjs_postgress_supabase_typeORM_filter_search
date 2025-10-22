import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('employees')  // Table name in DB
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 100 })
  department: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'int', nullable: true })
  age: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  position: string;
}
