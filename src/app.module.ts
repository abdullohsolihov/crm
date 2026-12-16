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
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { TeachersModule } from './modules/teachers/teachers.module.js';
import { EmailModule } from './common/email/email.module.js';
import { RedisModule } from './redis/redis.module.js';
import { StudentsModule } from './modules/students/students.module.js';
import { GroupsModule } from './modules/groups/groups.module.js';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    ServeStaticModule.forRoot({
      rootPath:join(process.cwd(),"src","uploads"),
      serveRoot:"/uploads"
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
    TeachersModule,
    EmailModule,
    RedisModule,
    StudentsModule,
    GroupsModule
  ],
})
export class AppModule {}
