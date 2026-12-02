import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { UserRole } from '../../users/entities/user.entity';

@Injectable()
export class RolesGuard implements CanActivate {

  // Ninjectiw Reflector bech na9raw les rôles eli ma7toutin fel decorators
  constructor(private reflector: Reflector) {}

  // Fonction bech tet2aked ken user 3andou permission bech ya3mel accès lel route
  canActivate(context: ExecutionContext): boolean {

    // Njibou les rôles eli lezemin bech user ynajem ya3mel accès lel route
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Ken ma fama 7ata rôle spécifique, nsam7ou lel user ya3mel accès
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // Njibou request mta3 utilisateur
    const request = context.switchToHttp().getRequest();

    // Njibou informations mta3 user connecté men request
    const user = request.user;

    // Ken user mech mawjoud wala role mte3ou mahouche mel rôles autorisés, nraj3ou erreur 403
    if (!user || !requiredRoles.includes(user.role)) {
      throw new ForbiddenException('You do not have permission');
    }

    // Ken user 3andou rôle autorisé, nsam7oulou ya3mel accès
    return true;
  }
}