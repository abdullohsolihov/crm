import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module.js';
import { SeederModule } from './core/seed/seeder.module.js';
import { CentersModule } from './modules/centers/centers.module.js';
import { BranchModule } from './modules/branch/branch.module.js';
import { AuthModule } from './modules/auth/auth.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    PrismaModule,
    SeederModule,
    AuthModule,
    CentersModule,
    BranchModule,
    
  ],
})
export class AppModule {}
