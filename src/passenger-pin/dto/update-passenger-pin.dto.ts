import { PartialType } from '@nestjs/swagger';
import { CreatePassengerPinDto } from './create-passenger-pin.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';

export class UpdatePassengerPinDto extends PartialType(CreatePassengerPinDto) {
  @ApiProperty({ 
    description: 'Pin status', 
    enum: ['active', 'picked_up', 'cancelled', 'expired'],
    required: false
  })
  @IsEnum(['active', 'picked_up', 'cancelled', 'expired'])
  @IsOptional()
  status?: 'active' | 'picked_up' | 'cancelled' | 'expired';
}
