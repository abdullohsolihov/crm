import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateCourseDto } from './dto/createCourse.dto.js';

@Injectable()
export class CoursesService {
    constructor(private prisma: PrismaService) { }

    private async checkBranchs(user: { branch_id: number, center_id: number }, branchIds: number[]) {
        if (user.branch_id) {
            const existCenter = await this.prisma.branches.findFirst({
                where: {
                    id: user.branch_id
                },
                select: {
                    center_id: true
                }
            })

            const allBranches = await this.prisma.branches.findMany({
                where: {
                    center_id: existCenter?.center_id
                },
                select: {
                    id: true
                }
            })

            for (let branchId of branchIds) {
                if (allBranches.some(b => b.id === branchId)) {
                    throw new BadRequestException(`You can't add cource to this branchId = ${branchId}`)
                }
            }

        } else {
            const allBranches = await this.prisma.branches.findMany({
                where: {
                    center_id: user.center_id
                },
                select: {
                    id: true
                }
            })

            for (let branchId of branchIds) {
                if (!allBranches.some(b => b.id === branchId)) {
                    throw new BadRequestException(`You can't add cource to this branchId = ${branchId}`)
                }
            }
        }
    }

    private async checkBranch(user: { branch_id: number, center_id: number }, branchId: number) {
        if (user.center_id) {
            const existBranch = await this.prisma.branches.findFirst({
                where: {
                    center_id: user.center_id,
                    id: branchId
                }
            })

            if (!existBranch) {
                throw new ForbiddenException("You can`t add staff to this branch!")
            }
        } else {
            if (branchId != user.branch_id) {
                throw new ForbiddenException("You can`t add staff to this branch!")
            }
        }
    }


    async getCourses(branchId: number, user: { branch_id: number, center_id: number }) {

        const existBranch = await this.prisma.branches.findFirst({
            where: {
                id: branchId
            }
        })

        if (!existBranch) {
            throw new NotFoundException("Branch not found with this id")
        }

        
        await this.checkBranch(user, branchId)


        const courses = await this.prisma.courses.findMany({
            where: {
                branch_id: branchId
            },
            select: {
                id: true,
                name: true,
                duration_hours: true,
                duration_month: true,
                price: true,
                description: true,
                created_at: true
            },
            orderBy: {
                created_at: "desc"
            }
        })

        return {
            succes: true,
            data: courses
        }
    }

    async CreateCourse(data: CreateCourseDto, user: { branch_id: number, center_id: number }) {

        await this.checkBranchs(user, data.branchIds)

        const existCourse = await this.prisma.courses.findFirst({
            where: {
                name: data.name,
                branch_id: {
                    in: data.branchIds
                }
            }
        })

        if (existCourse) {
            throw new BadRequestException("Course with this name already exists!")
        }

        for (let branchId of data.branchIds) {
            await this.prisma.courses.create({
                data: {
                    name: data.name,
                    duration_hours: data.duration_hours,
                    duration_month: data.duration_month,
                    description: data.description,
                    price: data.price,
                    branch_id: branchId
                }
            })
        }

        return {
            succes: true,
            message: "Course created succesfully!"
        }
    }




}
