import { relations } from 'drizzle-orm';
import { pgTable, text, integer, real, timestamp, index, pgEnum } from 'drizzle-orm/pg-core';
import { user } from '../auth/auth.schema';

export const vehicleStatusEnum = pgEnum('vehicle_status', ['available', 'in_route', 'offline']);
export const vehicleTypeEnum = pgEnum('vehicle_type', ['van', 'car', 'bus', 'suv', 'sedan', 'motorcycle']);

export const vehicle = pgTable(
  'vehicle',
  {
    id: text('id').primaryKey(),
    driverId: text('driver_id')
      .notNull()
      .unique()
      .references(() => user.id, { onDelete: 'cascade' }),
    plateNumber: text('plate_number').notNull(),
    vehicleType: vehicleTypeEnum('vehicle_type').default('van').notNull(),
    capacity: integer('capacity').default(15).notNull(),
    currentPassengers: integer('current_passengers').default(0).notNull(),
    status: vehicleStatusEnum('status').notNull().default('available'),
    currentLocationLat: real('current_location_lat'),
    currentLocationLng: real('current_location_lng'),
    speed: real('speed'), // km/h
    heading: real('heading'), // degrees (0-360)
    lastUpdated: timestamp('last_updated').defaultNow().$onUpdate(() => new Date()),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('vehicle_driverId_idx').on(table.driverId),
    index('vehicle_status_idx').on(table.status),
  ],
);

export const vehicleRelations = relations(vehicle, ({ one }) => ({
  driver: one(user, {
    fields: [vehicle.driverId],
    references: [user.id],
  }),
}));
