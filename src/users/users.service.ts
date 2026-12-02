import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    // Ninjectiw repository mta3 User bech net3amlou m3a les données mta3 users
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  // Fonction bech njibou profile mta3 user selon l'id mte3ou
  async findProfile(id: number) {

    // Nlawjou 3la user fi database 7asb l'id
    const user = await this.userRepository.findOne({
      where: { id },
    });

    // Ken user mech mawjoud, narj3ou erreur 404
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Narj3ou ken les informations eli n7ebou nbaynouhom fel profile
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      role: user.role,
    };
  }
}
