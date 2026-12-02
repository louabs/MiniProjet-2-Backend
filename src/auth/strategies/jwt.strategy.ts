import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

  // Ninjectiw ConfigService bech njibou JWT_SECRET men fichier .env
  constructor(configService: ConfigService) {
    super({
      // Nextractiw JWT token men Authorization header eli yebda b Bearer
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      // Ma n5aliwech les tokens eli expired ya3mlou accès
      ignoreExpiration: false,

      // Nesta3mlou clé secrète bech nverifyiw signature mta3 token
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    });
  }

  // Fonction tet3ada ba3ed ma token yetverify correctement
  async validate(payload: any) {

    // Nraj3ou les informations mta3 user eli mawjoudin fi JWT payload
    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}
