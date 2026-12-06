import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';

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
}
