import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';

describe('AuthController', () => {

  // Nreserviw variable bech n5aznou fiha AuthController
  let controller: AuthController;

  // Hedha yet3ada 9bal kol test
  beforeEach(async () => {

    // Na3mlou module spécial lel tests w n7otou fih AuthController
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
    }).compile();

    // Njibou AuthController men module mta3 test
    controller = module.get<AuthController>(AuthController);
  });

  // Ntestiw ken AuthController tsan3et correctement w mahech undefined
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
