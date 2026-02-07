import { ApiProperty } from '@nestjs/swagger';

export class PassengerPinDto {
  @ApiProperty({ description: 'Passenger pin ID', example: 'pin_123' })
  id: string;

  @ApiProperty({ description: 'Passenger user ID', example: 'user_123' })
  passengerId: string;

  @ApiProperty({ description: 'Pickup location (JSON object)', example: { address: '123 Main St' } })
  pickupLocation: string;

  @ApiProperty({ description: 'Pickup latitude', example: 14.5995 })
  pickupLocationLat: number;

  @ApiProperty({ description: 'Pickup longitude', example: 120.9842 })
  pickupLocationLng: number;

  @ApiProperty({ description: 'Pickup time', example: '2024-01-15T10:30:00Z', nullable: true })
  pickupTime: Date | null;

  @ApiProperty({ description: 'Additional notes', example: 'Near the park entrance', nullable: true })
  notes: string | null;

  @ApiProperty({ 
    description: 'Pin status', 
    enum: ['active', 'picked_up', 'cancelled', 'expired'],
    example: 'active' 
  })
  status: string;

  @ApiProperty({ description: 'Creation timestamp', example: '2024-01-15T08:00:00Z' })
  createdAt: Date;

  @ApiProperty({ description: 'Expiration time (ISO 8601)', example: '2024-01-15T12:00:00Z' })
  expiresAt: string;
}
