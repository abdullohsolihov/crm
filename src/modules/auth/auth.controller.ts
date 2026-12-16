import { Body, Controller, Post, Put } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { ForgetPasswordDto, SendOtpDto } from './dto/forget.password.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}

    @Post("login")
    async login(@Body() data: LoginDto){
        return this.authService.login(data)
    }

    @Post("login/creator")
    async loginCreator(@Body() data : LoginDto){
        return this.authService.loginCreator(data)
    }

    @Post("send/otp")
    async sendOtp(@Body() data: SendOtpDto){
        return this.authService.sendOtp(data)
    }

    @Put("forget/password")
    async passwordChange(@Body() data:ForgetPasswordDto){
        return this.authService.passwordChange(data)
    }
}
