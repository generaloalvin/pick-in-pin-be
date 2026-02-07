import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { eq, and } from 'drizzle-orm';
import { Schema } from '../schema';
import { passengerPin } from './passenger-pin.schema';
import { CreatePassengerPinDto } from './dto/create-passenger-pin.dto';
import { UpdatePassengerPinDto } from './dto/update-passenger-pin.dto';
import { uuidv7 } from 'uuidv7';

@Injectable()
export class PassengerPinService {
  constructor(
    @Inject('DB')
    private readonly db: PostgresJsDatabase<Schema>,
  ) {}

  async create(createPassengerPinDto: CreatePassengerPinDto) {
    const id = uuidv7();
    const [newPin] = await this.db
      .insert(passengerPin)
      .values({
        id,
        passengerId: createPassengerPinDto.passengerId,
        pickupLocation: JSON.stringify(createPassengerPinDto.pickupLocation),
        pickupLocationLat: createPassengerPinDto.pickupLocationLat,
        pickupLocationLng: createPassengerPinDto.pickupLocationLng,
        pickupTime: createPassengerPinDto.pickupTime ? new Date(createPassengerPinDto.pickupTime) : null,
        notes: createPassengerPinDto.notes,
        expiresAt: createPassengerPinDto.expiresAt,
        status: 'active',
      })
      .returning();

    return newPin;
  }

  async findAll() {
    return this.db.select().from(passengerPin);
  }

  async findOne(id: string) {
    const [found] = await this.db
      .select()
      .from(passengerPin)
      .where(eq(passengerPin.id, id))
      .limit(1);

    if (!found) {
      throw new NotFoundException(`Passenger pin with ID ${id} not found`);
    }

    return found;
  }

  async findByPassengerId(passengerId: string) {
    return this.db
      .select()
      .from(passengerPin)
      .where(eq(passengerPin.passengerId, passengerId));
  }

  async findActiveByPassengerId(passengerId: string) {
    return this.db
      .select()
      .from(passengerPin)
      .where(
        and(
          eq(passengerPin.passengerId, passengerId),
          eq(passengerPin.status, 'active')
        )
      );
  }

  async update(id: string, updatePassengerPinDto: UpdatePassengerPinDto) {
    await this.findOne(id);

    const updateData: any = { ...updatePassengerPinDto };
    
    // Convert pickupLocation to JSON string if provided
    if (updatePassengerPinDto.pickupLocation) {
      updateData.pickupLocation = JSON.stringify(updatePassengerPinDto.pickupLocation);
    }

    // Convert pickupTime to Date if provided
    if (updatePassengerPinDto.pickupTime) {
      updateData.pickupTime = new Date(updatePassengerPinDto.pickupTime);
    }

    const [updated] = await this.db
      .update(passengerPin)
      .set(updateData)
      .where(eq(passengerPin.id, id))
      .returning();

    return updated;
  }

  async updateStatus(id: string, status: 'active' | 'picked_up' | 'cancelled' | 'expired') {
    await this.findOne(id);

    const [updated] = await this.db
      .update(passengerPin)
      .set({ status })
      .where(eq(passengerPin.id, id))
      .returning();

    return updated;
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.db.delete(passengerPin).where(eq(passengerPin.id, id));

    return { message: `Passenger pin with ID ${id} has been deleted` };
  }
}
