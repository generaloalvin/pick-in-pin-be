import { pgTable, text, timestamp, index, pgEnum, real } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { user } from '../auth/auth.schema';

export const passengerPinStatusEnum = pgEnum('passenger_pin_status', [
  'active',
  'picked_up',
  'cancelled',
  'expired',
]);

export const passengerPin = pgTable(
  'passenger_pin',
  {
    id: text('id').primaryKey(),
    passengerId: text('passenger_id')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    pickupLocation: text('pickup_location').notNull(), // JSON location object stored as TEXT
    pickupLocationLat: real('pickup_location_lat').notNull(),
    pickupLocationLng: real('pickup_location_lng').notNull(),
    pickupTime: timestamp('pickup_time', { withTimezone: true }),
    notes: text('notes'),
    status: passengerPinStatusEnum('status').notNull().default('active'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    expiresAt: text('expires_at').notNull(), // ISO 8601 datetime
  },
  (table) => [
    index('passenger_pin_passengerId_idx').on(table.passengerId),
    index('passenger_pin_status_idx').on(table.status),
    index('passenger_pin_expiresAt_idx').on(table.expiresAt),
  ],
);

export const passengerPinRelations = relations(passengerPin, ({ one }) => ({
  passenger: one(user, {
    fields: [passengerPin.passengerId],
    references: [user.id],
  }),
}));
