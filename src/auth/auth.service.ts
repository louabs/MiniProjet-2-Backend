import {
  Injectable,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User, UserRole } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    // Ninjectiw repository mta3 User bech net3amlou m3a les utilisateurs fel database
    @InjectRepository(User)
    private userRepository: Repository<User>,

    // Ninjectiw JwtService bech nsobou tokens JWT
    private jwtService: JwtService,
  ) {}

  // Fonction bech nsajlou utilisateur jdid
  async register(registerDto: RegisterDto, currentUser?: User) {

    // Nextractiw les informations eli jena men formulaire d'inscription
    const { email, username, password, role } = registerDto;

    // Nlawjou ken fama utilisateur deja enregistré b nafs email
    const existingUser = await this.userRepository.findOne({
      where: { email },
    });

    // Ken email deja mawjoud, narj3ou erreur 409 Conflict
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    // User public ynajem ya3mel compte TECH bark
    // Ken ADMIN connecté, ynajem ya3mel compte ADMIN o5rin
    if (role === UserRole.ADMIN && currentUser?.role !== UserRole.ADMIN) {
      throw new ForbiddenException('Only admins can create admin accounts');
    }

    // Nhashiw password 9bal ma nsajlouh fel database bech ma yet5azench en clair
    const hashedPassword = await bcrypt.hash(password, 10);

    // Na5l9ou utilisateur jdid w n7adou role 7asb les permissions mta3ou
    const user = this.userRepository.create({
      email,
      username,
      password: hashedPassword,
      role: currentUser?.role === UserRole.ADMIN ? (role ?? UserRole.TECH) : UserRole.TECH,
    });

    // Nsavew utilisateur fi database
    const savedUser = await this.userRepository.save(user);

    // Narj3ou les informations mta3 user men ghir password
    return {
      id: savedUser.id,
      email: savedUser.email,
      username: savedUser.username,
      role: savedUser.role,
    };
  }

  // Fonction bech na3mlou login lel utilisateur
  async login(loginDto: LoginDto) {

    // Nextractiw email w password men formulaire login
    const { email, password } = loginDto;

    // Nlawjou 3la utilisateur fi database 7asb email
    const user = await this.userRepository.findOne({
      where: { email },
    });

    // Ken user mech mawjoud, narj3ou erreur 401 Unauthorized
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // N9arnou password eli dkhalou l'utilisateur m3a password hashé fi database
    const passwordMatch = await bcrypt.compare(password, user.password);

    // Ken password ghalet, narj3ou erreur 401
    if (!passwordMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // N7adhrou les informations elli bech nda5louhoum fi JWT token
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    // Ncréyiw JWT token w narj3ouh lel utilisateur bech yesta3mlou fi requêtes lokhrin
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
