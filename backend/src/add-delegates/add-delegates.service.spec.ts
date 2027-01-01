import { Test, TestingModule } from '@nestjs/testing';
import { AddDelegatesService } from './add-delegates.service.js';

describe('AddDelegatesService', () => {
  let service: AddDelegatesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AddDelegatesService],
    }).compile();

    service = module.get<AddDelegatesService>(AddDelegatesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
