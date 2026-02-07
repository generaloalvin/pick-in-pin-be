import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { VehicleDto } from './dto/vehicle.dto';

@ApiTags('vehicles')
@Controller('api/v1/vehicles')
export class VehicleController {
  constructor(private readonly vehicleService: VehicleService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new vehicle' })
  @ApiBody({ type: CreateVehicleDto })
  @ApiResponse({
    status: 201,
    description: 'Vehicle created successfully',
    type: VehicleDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 409, description: 'Driver already has a vehicle' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() createVehicleDto: CreateVehicleDto) {
    return this.vehicleService.create(createVehicleDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all vehicles' })
  @ApiResponse({
    status: 200,
    description: 'List of all vehicles',
    type: [VehicleDto],
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll() {
    return this.vehicleService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a vehicle by ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'Vehicle ID' })
  @ApiResponse({
    status: 200,
    description: 'Vehicle found',
    type: VehicleDto,
  })
  @ApiResponse({ status: 404, description: 'Vehicle not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Param('id') id: string) {
    return this.vehicleService.findOne(id);
  }

  @Get('driver/:driverId')
  @ApiOperation({ summary: 'Get vehicle by driver ID' })
  @ApiParam({ name: 'driverId', type: 'string', description: 'Driver user ID' })
  @ApiResponse({
    status: 200,
    description: 'Vehicle found',
    type: VehicleDto,
  })
  @ApiResponse({ status: 404, description: 'Vehicle not found for this driver' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findByDriver(@Param('driverId') driverId: string) {
    return this.vehicleService.findByDriverId(driverId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a vehicle' })
  @ApiParam({ name: 'id', type: 'string', description: 'Vehicle ID' })
  @ApiBody({ type: UpdateVehicleDto })
  @ApiResponse({
    status: 200,
    description: 'Vehicle updated successfully',
    type: VehicleDto,
  })
  @ApiResponse({ status: 404, description: 'Vehicle not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 409, description: 'Driver already has a vehicle' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Param('id') id: string,
    @Body() updateVehicleDto: UpdateVehicleDto,
  ) {
    return this.vehicleService.update(id, updateVehicleDto);
  }

  @Patch(':id/location')
  @ApiOperation({ summary: 'Update vehicle location and movement data' })
  @ApiParam({ name: 'id', type: 'string', description: 'Vehicle ID' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['lat', 'lng'],
      properties: {
        lat: { type: 'number', example: 14.5995 },
        lng: { type: 'number', example: 120.9842 },
        speed: { type: 'number', example: 45 },
        heading: { type: 'number', example: 180 },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Location updated successfully',
    type: VehicleDto,
  })
  @ApiResponse({ status: 404, description: 'Vehicle not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async updateLocation(
    @Param('id') id: string,
    @Body() body: { lat: number; lng: number; speed?: number; heading?: number },
  ) {
    return this.vehicleService.updateLocation(
      id,
      body.lat,
      body.lng,
      body.speed,
      body.heading,
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a vehicle' })
  @ApiParam({ name: 'id', type: 'string', description: 'Vehicle ID' })
  @ApiResponse({ status: 204, description: 'Vehicle deleted successfully' })
  @ApiResponse({ status: 404, description: 'Vehicle not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async remove(@Param('id') id: string) {
    return this.vehicleService.remove(id);
  }
}
