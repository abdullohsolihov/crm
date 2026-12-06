import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateRomDto } from './dto/createRooms.dto.js';

@Injectable()
export class RoomsService {
    constructor(private prisma: PrismaService) { }

    async getAllRooms(branchId: number, user: { branch_id: number, center_id: number }) {

        if (user.branch_id && user.branch_id !== branchId) {
            throw new ForbiddenException("You are not autorized to create room in this branch!")
        } else {
            const existBranch = await this.prisma.branches.findFirst({
                where: {
                    center_id: user.center_id,
                    id: branchId
                }
            })

            if (!existBranch) {
               throw new ForbiddenException("You are not autorized to create room in this branch!")
            }
        }

        let rooms = await this.prisma.rooms.findMany({
            where: {
                branch_id: branchId
            },
            select: { 
                id: true,
                name: true,
                capasity: true,
                created_at: true
            }
        })


        return {
            succes: true,
            data: rooms
        }
    }

    async crerateRoom(data: CreateRomDto, branchId: number, user: { branch_id: number, center_id: number }) {

        if (user.branch_id && user.branch_id !== branchId) {
            throw new ForbiddenException("You are not autorized to create room in this branch!")
        } else {
            const existBranch = await this.prisma.branches.findFirst({
                where: {
                    center_id: user.center_id,
                    id: branchId
                }
            })

            if (!existBranch) {
                throw new ForbiddenException("You are not autorized to create room in this branch!")
            }
        }

        const existRoom = await this.prisma.rooms.findFirst({
            where: {
                branch_id: branchId,
                name: data.name
            }
        })

        if (existRoom) {
            throw new ConflictException("Room already exist with this name!")
        }

        await this.prisma.rooms.create({
            data: {
                ...data,
                branch_id: branchId,
                capasity: data.capasity
            }
        })

        return {
            succes: true,
            message: "Room created!"
        }
    }
}
