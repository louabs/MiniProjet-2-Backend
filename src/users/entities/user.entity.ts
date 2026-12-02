import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

// N7adou les rôles eli ynajmou ykounou 3and les utilisateurs
export enum UserRole {
  ADMIN = 'ADMIN', // Administrateur
  TECH = 'TECH',   // Technicien
}

// Norbtou class User bel table users fi database
@Entity('users')
export class User {

  // ID yetgeneri automatiquement w kol user 3andou ID unique
  @PrimaryGeneratedColumn()
  id: number;

  // Email mta3 kol user lezem ykoun unique, ma yet3awedch
  @Column({ unique: true })
  email: string;

  // N5aznou mot de passe mta3 user fi database
  @Column()
  password: string;

  // N5aznou esm mta3 user
  @Column()
  username: string;

  // N7adou role mta3 user, ya ADMIN ya TECH
  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.TECH, // Ken mahatinech role, par défaut ya5ou TECH
  })
  role: UserRole;
}
