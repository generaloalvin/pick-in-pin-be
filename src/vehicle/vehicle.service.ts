import { Inject, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { eq } from 'drizzle-orm';
import { Schema } from '../schema';
import { vehicle } from './vehicle.schema';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { uuidv7 } from 'uuidv7';

@Injectable()
export class VehicleService {
  constructor(
    @Inject('DB')
    private readonly db: PostgresJsDatabase<Schema>,
  ) {}

  async create(createVehicleDto: CreateVehicleDto) {
    // Check if driver already has a vehicle
    const existingVehicle = await this.db
      .select()
      .from(vehicle)
      .where(eq(vehicle.driverId, createVehicleDto.driverId))
      .limit(1);

    if (existingVehicle.length > 0) {
      throw new ConflictException('Driver already has a vehicle assigned');
    }

    const id = uuidv7();
    const [newVehicle] = await this.db
      .insert(vehicle)
      .values({
        id,
        driverId: createVehicleDto.driverId,
        plateNumber: createVehicleDto.plateNumber,
        vehicleType: createVehicleDto.vehicleType ?? 'van',
        capacity: createVehicleDto.capacity ?? 15,
        currentPassengers: createVehicleDto.currentPassengers ?? 0,
        status: createVehicleDto.status ?? 'available',
        currentLocationLat: createVehicleDto.currentLocationLat,
        currentLocationLng: createVehicleDto.currentLocationLng,
        speed: createVehicleDto.speed,
        heading: createVehicleDto.heading,
        lastUpdated: new Date(),
      })
      .returning();

    return newVehicle;
  }

  async findAll() {
    return this.db.select().from(vehicle);
  }

  async findOne(id: string) {
    const [found] = await this.db
      .select()
      .from(vehicle)
      .where(eq(vehicle.id, id))
      .limit(1);

    if (!found) {
      throw new NotFoundException(`Vehicle with ID ${id} not found`);
    }

    return found;
  }

  async findByDriverId(driverId: string) {
    const [found] = await this.db
      .select()
      .from(vehicle)
      .where(eq(vehicle.driverId, driverId))
      .limit(1);

    if (!found) {
      throw new NotFoundException(`Vehicle for driver ${driverId} not found`);
    }

    return found;
  }

  async update(id: string, updateVehicleDto: UpdateVehicleDto) {
    const existing = await this.findOne(id);

    // If updating driverId, check if new driver already has a vehicle
    if (updateVehicleDto.driverId && updateVehicleDto.driverId !== existing.driverId) {
      const existingVehicle = await this.db
        .select()
        .from(vehicle)
        .where(eq(vehicle.driverId, updateVehicleDto.driverId))
        .limit(1);

      if (existingVehicle.length > 0) {
        throw new ConflictException('Driver already has a vehicle assigned');
      }
    }

    const [updated] = await this.db
      .update(vehicle)
      .set({
        ...updateVehicleDto,
        lastUpdated: new Date(),
      })
      .where(eq(vehicle.id, id))
      .returning();

    return updated;
  }

  async updateLocation(
    id: string,
    lat: number,
    lng: number,
    speed?: number,
    heading?: number,
  ) {
    await this.findOne(id);

    const [updated] = await this.db
      .update(vehicle)
      .set({
        currentLocationLat: lat,
        currentLocationLng: lng,
        speed,
        heading,
        lastUpdated: new Date(),
      })
      .where(eq(vehicle.id, id))
      .returning();

    return updated;
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.db.delete(vehicle).where(eq(vehicle.id, id));

    return { message: `Vehicle with ID ${id} has been deleted` };
  }
}
