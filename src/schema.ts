import { account, session, user, verification } from './auth/auth.schema';
import { vehicle } from './vehicle/vehicle.schema';
import { passengerPin } from './passenger-pin/passenger-pin.schema';

export const schema = {
  user,
  session,
  account,
  verification,
  vehicle,
  passengerPin,
};
export type Schema = typeof schema;
