import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module.js';
import { SeederModule } from './core/seed/seeder.module.js';
import { CentersModule } from './modules/centers/centers.module.js';
import { BranchModule } from './modules/branch/branch.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { CreatorModule } from './modules/creator/creator.module.js';
import { RoomsModule } from './modules/rooms/rooms.module.js';
import { CoursesModule } from './modules/courses/courses.module.js';
import { StaffModule } from './modules/staff/staff.module.js';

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
    CreatorModule,
    RoomsModule,
    CoursesModule,
    StaffModule,
    
  ],
})
export class AppModule {}
