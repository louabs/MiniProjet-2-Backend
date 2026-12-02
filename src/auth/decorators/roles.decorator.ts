import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../users/entities/user.entity';

// Hedha esm el clé eli bech nesta3mlouh bech nsajlou les rôles
export const ROLES_KEY = 'roles';

// Fonction Roles ta5ou plusieurs rôles w traja3 metadata fihom

export const Roles = (...roles: UserRole[]) =>
  SetMetadata(ROLES_KEY, roles);