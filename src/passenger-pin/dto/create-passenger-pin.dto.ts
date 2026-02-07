import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsDateString, IsObject } from 'class-validator';

export class CreatePassengerPinDto {
  @ApiProperty({ description: 'Passenger user ID', example: 'user_123' })
  @IsString()
  passengerId: string;

  @ApiProperty({ description: 'Pickup location (JSON object)', example: { address: '123 Main St' } })
  @IsObject()
  pickupLocation: Record<string, any>;

  @ApiProperty({ description: 'Pickup latitude', example: 14.5995 })
  @IsNumber()
  pickupLocationLat: number;

  @ApiProperty({ description: 'Pickup longitude', example: 120.9842 })
  @IsNumber()
  pickupLocationLng: number;

  @ApiProperty({ description: 'Pickup time (ISO 8601)', example: '2024-01-15T10:30:00Z', required: false })
  @IsDateString()
  @IsOptional()
  pickupTime?: string;

  @ApiProperty({ description: 'Additional notes', example: 'Near the park entrance', required: false })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiProperty({ description: 'Expiration time (ISO 8601)', example: '2024-01-15T12:00:00Z' })
  @IsString()
  expiresAt: string;
}
