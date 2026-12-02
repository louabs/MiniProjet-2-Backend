import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {

  // Nrezerviw variable bech naznou fiha AuthService
  let service: AuthService;

  // Hedha yet3ada 9bal kol test
  beforeEach(async () => {

    // Na3mlou module spécial lel tests w n7otou fih AuthService
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService],
    }).compile();

    // Njibou AuthService men module mta3 test
    service = module.get<AuthService>(AuthService);
  });

  // Ntestiw ken AuthService tsan3et correctement w mahech undefined
  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
