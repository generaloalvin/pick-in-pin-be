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
import { Session } from '@thallesp/nestjs-better-auth';
import type { UserSession } from '@thallesp/nestjs-better-auth';
import { PassengerPinService } from './passenger-pin.service';
import { CreatePassengerPinDto } from './dto/create-passenger-pin.dto';
import { UpdatePassengerPinDto } from './dto/update-passenger-pin.dto';
import { PassengerPinDto } from './dto/passenger-pin.dto';

@ApiTags('passenger-pins')
@Controller('api/v1/passenger-pins')
export class PassengerPinController {
  constructor(private readonly passengerPinService: PassengerPinService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new passenger pin' })
  @ApiBody({ type: CreatePassengerPinDto })
  @ApiResponse({
    status: 201,
    description: 'Passenger pin created successfully',
    type: PassengerPinDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() createPassengerPinDto: CreatePassengerPinDto) {
    return this.passengerPinService.create(createPassengerPinDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all passenger pins for the authenticated user' })
  @ApiResponse({
    status: 200,
    description: 'List of passenger pins for the current user',
    type: [PassengerPinDto],
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll(@Session() session: UserSession) {
    return this.passengerPinService.findByPassengerId(session.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a passenger pin by ID' })
  @ApiParam({ name: 'id', type: 'string', description: 'Passenger pin ID' })
  @ApiResponse({
    status: 200,
    description: 'Passenger pin found',
    type: PassengerPinDto,
  })
  @ApiResponse({ status: 404, description: 'Passenger pin not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Param('id') id: string) {
    return this.passengerPinService.findOne(id);
  }

  @Get('passenger/:passengerId')
  @ApiOperation({ summary: 'Get all pins for a specific passenger' })
  @ApiParam({ name: 'passengerId', type: 'string', description: 'Passenger user ID' })
  @ApiResponse({
    status: 200,
    description: 'List of passenger pins',
    type: [PassengerPinDto],
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findByPassenger(@Param('passengerId') passengerId: string) {
    return this.passengerPinService.findByPassengerId(passengerId);
  }

  @Get('passenger/:passengerId/active')
  @ApiOperation({ summary: 'Get active pins for a specific passenger' })
  @ApiParam({ name: 'passengerId', type: 'string', description: 'Passenger user ID' })
  @ApiResponse({
    status: 200,
    description: 'List of active passenger pins',
    type: [PassengerPinDto],
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findActiveByPassenger(@Param('passengerId') passengerId: string) {
    return this.passengerPinService.findActiveByPassengerId(passengerId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a passenger pin' })
  @ApiParam({ name: 'id', type: 'string', description: 'Passenger pin ID' })
  @ApiBody({ type: UpdatePassengerPinDto })
  @ApiResponse({
    status: 200,
    description: 'Passenger pin updated successfully',
    type: PassengerPinDto,
  })
  @ApiResponse({ status: 404, description: 'Passenger pin not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async update(
    @Param('id') id: string,
    @Body() updatePassengerPinDto: UpdatePassengerPinDto,
  ) {
    return this.passengerPinService.update(id, updatePassengerPinDto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update passenger pin status' })
  @ApiParam({ name: 'id', type: 'string', description: 'Passenger pin ID' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['status'],
      properties: {
        status: {
          type: 'string',
          enum: ['active', 'picked_up', 'cancelled', 'expired'],
          example: 'picked_up',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Status updated successfully',
    type: PassengerPinDto,
  })
  @ApiResponse({ status: 404, description: 'Passenger pin not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { status: 'active' | 'picked_up' | 'cancelled' | 'expired' },
  ) {
    return this.passengerPinService.updateStatus(id, body.status);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a passenger pin' })
  @ApiParam({ name: 'id', type: 'string', description: 'Passenger pin ID' })
  @ApiResponse({ status: 204, description: 'Passenger pin deleted successfully' })
  @ApiResponse({ status: 404, description: 'Passenger pin not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async remove(@Param('id') id: string) {
    return this.passengerPinService.remove(id);
  }
}
