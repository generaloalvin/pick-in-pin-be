import { account, session, user, verification } from './auth/auth.schema';
import { vehicle } from './vehicle/vehicle.schema';

export const schema = {
  user,
  session,
  account,
  verification,
  vehicle,
};
export type Schema = typeof schema;
