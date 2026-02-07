import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { schema } from './schema';
import { DrizzlePGConfig, DrizzlePGModule } from '@knaadh/nestjs-drizzle-pg';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './auth';
import { VehicleModule } from './vehicle/vehicle.module';
import { PassengerPinModule } from './passenger-pin/passenger-pin.module';

@Module({
  imports: [
    AuthModule.forRoot({ auth }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DrizzlePGModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      tag: 'DB',
      useFactory: (configService: ConfigService): DrizzlePGConfig => {
        const databaseUser = configService.get<string>('DATABASE_USER') ?? '';
        const databasePassword =
          configService.get<string>('DATABASE_PASSWORD') ?? '';
        const databaseHost = configService.get<string>('DATABASE_HOST') ?? '';
        const databasePort = configService.get<string>('DATABASE_PORT') ?? '';
        const databaseName = configService.get<string>('DATABASE_NAME') ?? '';
        const databaseUrl = `postgresql://${databaseUser}:${databasePassword}@${databaseHost}:${databasePort}/${databaseName}`;
        return {
          pg: {
            connection: 'client',
            config: { connectionString: databaseUrl },
          },
          config: { schema: { ...schema } },
        };
      },
    }),
    UserModule,
    VehicleModule,
    PassengerPinModule,
  ],
})
export class AppModule {}
