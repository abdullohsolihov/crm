import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import argon from "argon2"
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService:JwtService
    ) { }

    async login(data: LoginDto) {
        const { phone, password } = data

        let exitStaff = await this.prisma.staff.findFirst({
            where: {
                phone: phone
            }
        })

        if (!exitStaff) {
            throw new NotFoundException("Staff not found with this phone or password")
        }
        if (!await argon.verify(exitStaff.password, password)) {
            throw new NotFoundException("Staff not found with this phone or password")
        }

        return {
            succes: true,
            message: "You are login",
            accessToken:this.jwtService.sign(exitStaff,{secret:process.env.JWT_SECRET})
        }
    }
}
