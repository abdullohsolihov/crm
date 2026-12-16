import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { RedisService } from '../../redis/redis.service.js';

@Module({
  imports:[
    JwtModule.register({
      global:true,
      secret:process.env.JWT_SECRET,
      signOptions:{
        expiresIn:"30m"
      }
    })
  ],
  controllers: [AuthController],
  providers: [AuthService,RedisService]
})
export class AuthModule {}
