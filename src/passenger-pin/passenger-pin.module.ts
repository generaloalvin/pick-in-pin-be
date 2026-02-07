import { Module } from '@nestjs/common';
import { PassengerPinController } from './passenger-pin.controller';
import { PassengerPinService } from './passenger-pin.service';

@Module({
  controllers: [PassengerPinController],
  providers: [PassengerPinService],
  exports: [PassengerPinService],
})
export class PassengerPinModule {}
