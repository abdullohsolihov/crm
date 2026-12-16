import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateStudentDto } from './dto/CreateStudent.dto.js';
import argon from 'argon2';

@Injectable()
export class StudentsService {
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

    async getAllStudents(user: { branch_id: number, center_id: number }) {

        await this.checkBranch(user, user.branch_id)
        let students = await this.prisma.students.findMany({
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
            data: students
        }
    }

    async createStudent(data: CreateStudentDto, user: { branch_id: number, center_id: number, id: number }, fileName?: string) {

        await this.checkBranch(user,data.branch_id)

        const hashPass = await argon.hash(data.password)

        const newStudent = await this.prisma.students.create({
            data: {
                fullname: data.fullname,
                phone: data.phone,
                photo: fileName || null,
                email: data.email,
                password: hashPass,
                birthdate: new Date(data.birthdate),
                gender: data.gender,
                branch_id: data.branch_id,
                groupStudents: {
                    create: data.groupIds?.map((groupId) => ({
                        group_id: groupId,
                    }))
                },
                created_by: user.id
            }

        });

        return {
            succes: true,
            message: "Student craeted succesfullly!"
        }
    }
}
