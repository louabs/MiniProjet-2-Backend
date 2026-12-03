
// nmportiw decorateurs elazmin mn TypeORM 
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

// @Entity transformi classe l entité TypeORM
// "spare_parts" sera créée fi MySQL
@Entity('spare_parts')
export class SparePart {

//  @PrimaryGeneratedColumn() defini clé primaire

  @PrimaryGeneratedColumn()
  id: number;
// defini colonne fi table 
// unique ya3ni colonne matet3awedch 
  @Column({ unique: true })
  name: string;
// defini colonne stock de type (int)
// stock égal a 0 par defaut
  @Column({ type: 'int', default: 0 })
  stock: number;
// defini colonne prix nestokiw fiha un nombre decimal ,10 howa nombre total des chiffres,2 nbres des chiffres apres la virgule 
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  price: number;
}
