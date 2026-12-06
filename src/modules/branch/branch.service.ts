import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateBranchDto } from './dto/CreateBranch.dto.js';

@Injectable()
export class BranchService {
    constructor(private prisma: PrismaService) { }

    async getAllBranches(user: { center_id: number }) {
        const branches = await this.prisma.branches.findMany({
            where: {
                center_id: user.center_id
            },
            select: {
                id: true,
                name: true,
                phone: true,
                address: true,
                created_at: true
            }
        })

        return {
            succes: true,
            data: branches
        }
    }


    async createBranch(data: CreateBranchDto, user: { center_id: number }) {

        let existBranch = await this.prisma.branches.findFirst({
            where: {
                phone: data.phone
            }
        })

        if (existBranch) {
            throw new ConflictException("Branch already exist this phone!")
        }
        await this.prisma.branches.create({
            data: {
                ...data,
                center_id: user.center_id
            }
        })

        return {
            succes: true,
            message: "Branch created!"
        }
    }
}
