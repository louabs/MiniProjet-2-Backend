
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  // nreserviw variable bech n5aznou fiha service mta3 Users
  let service: UsersService;

  // Hedhi tet3awed 9bal kol test
  beforeEach(async () => {

    // Na3mlou module mta3 test w n7otou fih UsersService
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    // Njibou UsersService men module mta3 test
    service = module.get<UsersService>(UsersService);
  });

  // Ntestiw eli UsersService mawjoud w tet3ada creation mte3ou correctement
  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
