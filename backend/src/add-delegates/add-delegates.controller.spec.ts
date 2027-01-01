import { Test, TestingModule } from '@nestjs/testing';
import { AddDelegatesController } from './add-delegates.controller.js';

describe('AddDelegatesController', () => {
  let controller: AddDelegatesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AddDelegatesController],
    }).compile();

    controller = module.get<AddDelegatesController>(AddDelegatesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
