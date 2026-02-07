import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsInt, IsNumber, IsOptional, Min, Max } from 'class-validator';

export class CreateVehicleDto {
  @ApiProperty({ description: 'Driver user ID', example: 'user_123' })
  @IsString()
  driverId: string;

  @ApiProperty({ description: 'Vehicle plate number', example: 'ABC-1234' })
  @IsString()
  plateNumber: string;

  @ApiProperty({ 
    description: 'Type of vehicle', 
    enum: ['van', 'car', 'bus', 'suv', 'sedan', 'motorcycle'],
    default: 'van' 
  })
  @IsEnum(['van', 'car', 'bus', 'suv', 'sedan', 'motorcycle'])
  @IsOptional()
  vehicleType?: 'van' | 'car' | 'bus' | 'suv' | 'sedan' | 'motorcycle';

  @ApiProperty({ description: 'Vehicle passenger capacity', example: 15, default: 15 })
  @IsInt()
  @Min(1)
  @IsOptional()
  capacity?: number;

  @ApiProperty({ description: 'Current number of passengers', example: 0, default: 0 })
  @IsInt()
  @Min(0)
  @IsOptional()
  currentPassengers?: number;

  @ApiProperty({ 
    description: 'Vehicle status', 
    enum: ['available', 'in_route', 'offline'],
    default: 'available' 
  })
  @IsEnum(['available', 'in_route', 'offline'])
  @IsOptional()
  status?: 'available' | 'in_route' | 'offline';

  @ApiProperty({ description: 'Current latitude', example: 14.5995, required: false })
  @IsNumber()
  @IsOptional()
  currentLocationLat?: number;

  @ApiProperty({ description: 'Current longitude', example: 120.9842, required: false })
  @IsNumber()
  @IsOptional()
  currentLocationLng?: number;

  @ApiProperty({ description: 'Vehicle speed in km/h', example: 45, required: false })
  @IsNumber()
  @Min(0)
  @IsOptional()
  speed?: number;

  @ApiProperty({ description: 'Vehicle heading in degrees (0-360)', example: 180, required: false })
  @IsNumber()
  @Min(0)
  @Max(360)
  @IsOptional()
  heading?: number;
}
