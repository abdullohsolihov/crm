import { Get, Injectable } from '@nestjs/common';
import { CreateCreatorDto } from './dto/createCretor.dto.js';
import { PrismaService } from '../../core/database/prisma.service.js';
import argon from "argon2"

@Injectable()
export class CreatorService {
    constructor(private prisma: PrismaService) { }


    async getAllCreators() {
        const creators = await this.prisma.creators.findMany({
            select: {
                id: true,
                fullname: true,
                phone: true,
                center:{
                    select:{
                        id:true,
                        name:true,
                    }
                },
                created_at: true
            },
            orderBy:{
                created_at:'desc'
            }
        });

        return {
            succes: true,
            data: creators
        };
    }


    async createCreator(data: CreateCreatorDto, centerId: number) {
        const hashPass = await argon.hash(data.password)
        await this.prisma.creators.create({
            data: {
                ...data,
                fullname: data.fullname,
                password: hashPass,
                phone: data.phone,
                center_id: centerId,
            },
        });

        return {
            succes: true,
            message: "Creator created"
        }
    }
}
