import { account, session, user, verification } from './auth/auth.schema';

export const schema = {
  user,
  session,
  account,
  verification,
};
export type Schema = typeof schema;
