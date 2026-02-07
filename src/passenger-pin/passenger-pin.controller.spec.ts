import { Test, TestingModule } from '@nestjs/testing';
import { PassengerPinController } from './passenger-pin.controller';

describe('PassengerPinController', () => {
  let controller: PassengerPinController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PassengerPinController],
    }).compile();

    controller = module.get<PassengerPinController>(PassengerPinController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
