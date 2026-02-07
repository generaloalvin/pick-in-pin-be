import { ApiProperty } from '@nestjs/swagger';

export class VehicleDto {
  @ApiProperty({ description: 'Vehicle ID', example: 'vehicle_123' })
  id: string;

  @ApiProperty({ description: 'Driver user ID', example: 'user_123' })
  driverId: string;

  @ApiProperty({ description: 'Vehicle plate number', example: 'ABC-1234' })
  plateNumber: string;

  @ApiProperty({ 
    description: 'Type of vehicle', 
    enum: ['van', 'car', 'bus', 'suv', 'sedan', 'motorcycle'],
    example: 'van' 
  })
  vehicleType: string;

  @ApiProperty({ description: 'Vehicle passenger capacity', example: 15 })
  capacity: number;

  @ApiProperty({ description: 'Current number of passengers', example: 0 })
  currentPassengers: number;

  @ApiProperty({ 
    description: 'Vehicle status', 
    enum: ['available', 'in_route', 'offline'],
    example: 'available' 
  })
  status: string;

  @ApiProperty({ description: 'Current latitude', example: 14.5995, nullable: true })
  currentLocationLat: number | null;

  @ApiProperty({ description: 'Current longitude', example: 120.9842, nullable: true })
  currentLocationLng: number | null;

  @ApiProperty({ description: 'Vehicle speed in km/h', example: 45, nullable: true })
  speed: number | null;

  @ApiProperty({ description: 'Vehicle heading in degrees (0-360)', example: 180, nullable: true })
  heading: number | null;

  @ApiProperty({ description: 'Last location update timestamp', example: '2024-01-15T10:30:00Z', nullable: true })
  lastUpdated: Date | null;

  @ApiProperty({ description: 'Vehicle creation timestamp', example: '2024-01-15T08:00:00Z' })
  createdAt: Date;
}
