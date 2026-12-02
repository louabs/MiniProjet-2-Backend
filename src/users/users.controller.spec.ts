import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';

describe('UsersController', () => {

  // nreserviw variable bech n5aznou fiha UsersController
  let controller: UsersController;

  // Hedha yet3ada 9bal kol test
  beforeEach(async () => {

    // Na3mlou module spécial lel tests w n7otou fih UsersController
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
    }).compile();

    // Njibou UsersController men module mta3 test
    controller = module.get<UsersController>(UsersController);
  });

  // Ntestiw ken UsersController mawjoud w tsan3et correctement
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
