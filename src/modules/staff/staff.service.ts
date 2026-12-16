import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import argon from 'argon2';
import { CreateStaffDto } from './dto/createStaff.dto.js';

@Injectable()
export class StaffService {
    constructor(private prisma: PrismaService) { }

    private async checkBranch(user: {branch_id:number, center_id:number}, branchId:number){
        if(user.center_id){
            const existBranch = await this.prisma.branches.findFirst({
                where:{
                    center_id:user.center_id,
                    id:branchId
                }
            })

            if(!existBranch){
                throw new ForbiddenException("You can`t add staff to this branch!")
            }
        }else{
            if(branchId != user.branch_id){
                throw new ForbiddenException("You can`t add staff to this branch!")
            }
        }
    }

    async getStaff(branchId:number,user:{branch_id: number,center_id :number}){

        await this.checkBranch(user,branchId)

        const staff = await this.prisma.staff.findMany({
            select:{
                id:true,
                fullname:true,
                role:true,
                phone:true,
                email:true,
                photo:true,
                birthday:true,
                branch_id:true,
                created_at:true
            },
            where:{
                branch_id:{
                    not:null
                }
            }
        })

        return {
            succes:true,
            data:staff
        }
    }

    async createStaff(data: CreateStaffDto,user: { branch_id: number, center_id: number }, fileName?:string, ) {

        await this.checkBranch(user,data.branch_id)

        const existStaff = await this.prisma.staff.findFirst({
            where:{
                phone:data.phone,
                branch_id:data.branch_id
            }
        })

        if(existStaff){
            throw new ConflictException("Staff already exists in this branch")
        }

        const hashPass = await argon.hash(data.password)
        await this.prisma.staff.create({
            data: {
                ...data,
                fullname: data.fullname,
                phone: data.phone,
                email: data.email,
                photo:fileName,
                birthday: new Date(data.birthday),
                password: hashPass,
            }
        })

        return {
            succes: true,
            message: "Staff created succesfully"
        }
    }
}
