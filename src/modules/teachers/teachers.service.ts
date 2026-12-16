import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateTeacherDto } from './dto/createTeacher.dto.js';
import argon from "argon2"
import { isAwaitKeyword } from 'typescript';

@Injectable()
export class TeachersService {
    constructor(private prisma: PrismaService) { }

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

    async getAllTeachers(user:{branch_id:number,center_id:number}) {

       await this.checkBranch(user,user.branch_id)
        let teachers = await this.prisma.teachers.findMany({
            select: {
                id: true,
                fullname: true,
                phone: true,
                email: true,
                photo: true,
                gender: true,
                birthdate: true,
                created_at: true
            },
            orderBy: {
                created_at: "desc"
            }
        })

        return {
            succes: true,
            data: teachers
        }
    }


    async createTeacher(data: CreateTeacherDto, user:{ id:number, branch_id:number,center_id:number}, fileName?: string) {

        await this.checkBranch(user,data.branch_id)
        const hashPass = await argon.hash(data.password)
        await this.prisma.teachers.create({
            data: {
                fullname: data.fullname,
                phone: data.phone,
                password: hashPass,
                email: data.email,
                birthdate: data.birthdate,
                gender: data.gender,
                photo: fileName,
                teachersGroups: {
                    create: data.groupIds?.map((groupId) => ({
                        group_id: groupId,
                    }))
                },
                branch_id: data.branch_id,
                created_by: user.id
            }
        })
        return {
            succes: true,
            mesage: "Teacher succesfully created!"
        }
    }
}
