import { Injectable, Logger, OnApplicationBootstrap } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service.js";
import * as argon from "argon2";
import e from "express";


@Injectable()
export class SuperAdminSeeder implements OnApplicationBootstrap {
    constructor(private prisma:
        PrismaService) { }

    async onApplicationBootstrap() {
        const fullname = process.env.SUPERADMIN_FULLNAME;
        const phone = process.env.SUPERADMIN_PHONE;
        const email = process.env.SUPERADMIN_EMAIL;
        const password = process.env.SUPERADMIN_PASSWORD;
        const birthday = process.env.SUPERADMIN_BIRTHDATE;


        if (!fullname || !phone || !password || !email || !birthday) {
            throw new Error('SuperAdin .env sozlamalari topilmadi')
        }

        const existSuperAdmin = await this.prisma.staff.findFirst({
            where: { 
                role: 'superadmin',
                phone:phone },
        });

        if (existSuperAdmin) {
            Logger.log("SuperAdmin already exists!");
            return;
        }

        const hashPass = await argon.hash(password);

        await this.prisma.staff.create({
            data: {
                fullname,
                phone,
                email,
                password: hashPass,
                role: 'superadmin',
                birthday:new Date(birthday),
                branch_id:null
            },
        });

        Logger.log('SuperAdmin Created!');


    }
}