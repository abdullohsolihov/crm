import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import argon from "argon2"
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';
import { ForgetPasswordDto, SendOtpDto } from './dto/forget.password.dto.js';
import { EmailService } from '../../common/email/email.service.js';
import { RedisService } from '../../redis/redis.service.js';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private emailService: EmailService,
        private redisService: RedisService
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
            role: exitStaff.role,
            accessToken: this.jwtService.sign(exitStaff, { secret: process.env.JWT_SECRET })
        }
    }

    async loginCreator(data: LoginDto) {
        const { phone, password } = data

        let existCreator = await this.prisma.creators.findFirst({
            where: {
                phone: phone
            }
        })

        if (!existCreator) {
            throw new NotFoundException("Creator not found with this phone or password")
        }
        if (!await argon.verify(existCreator.password, password)) {
            throw new NotFoundException("Creator not found with this phone or password")
        }

        return {
            succes: true,
            message: "You are login",
            role: existCreator.role,
            accessToken: this.jwtService.sign(existCreator, { secret: process.env.JWT_SECRET })
        }

    }

    async passwordChange(data: ForgetPasswordDto) {

        let existUser = await this.prisma.staff.findFirst({
            where: {
                phone: data.phone
            }
        })

        if (!existUser) {
            throw new NotFoundException()
        }

        if(!existUser.branch_id){
            throw new NotFoundException("branchId not found")
        }

        let resOtp = await this.redisService.get(data.phone)


        if (!resOtp) {
            throw new BadRequestException("Otp code expire")
        }

        if (resOtp != data.code) {
            throw new BadRequestException("Otp code wrong!")
        }

        let hashPass = await argon.hash(data.newPassword)

        await this.prisma.staff.update({
            data: {
                password: hashPass
            },
            where: {
                branch_id_phone: {
                    branch_id: existUser.branch_id,
                    phone: data.phone
                }
            }
        })

        await this.redisService.del(data.phone)

        return {
            succes:true,
            message:"Password succesfully update!"
        }
    }

    async sendOtp(data: SendOtpDto) {
        let existUser = await this.prisma.staff.findFirst({
            where: {
                phone: data.phone
            }
        })

        if (!existUser) {
            throw new NotFoundException()
        }
        
        let existOtp = await this.redisService.get(data.phone)

        if(existOtp){
            throw new ConflictException("kod allaqachon yuborilgan")
        }

        let generateOtp = Math.floor(Math.random() * 100000)

        await this.emailService.sendEmail(existUser.email, generateOtp)

        await this.redisService.set(data.phone, generateOtp)

        return {
            succes: true,
            message: " Send otp code"
        }
    }
}
