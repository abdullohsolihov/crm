import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateCenterDto } from './dto/CenterCreate.dto.js';
import  argon  from "argon2";

@Injectable()
export class CentersService {
    constructor(private prisma:PrismaService){}

    async getAllCenter(){
        const staff = await this.prisma.centers.findMany({
            where:{
                status:'active',
            },
            orderBy:{
                id:'asc',
            },
            select:{
                name:true,
                phone:true,
                status:true,
                created_at:true,
                update_at:true,
            }
        });

        return{
            message:'All Centers',
            data:staff,
        };
    }

        async getAllDeleteCenter(){
        const staff = await this.prisma.centers.findMany({
            where:{
                status:'inactive'
            },
            orderBy:{
                id:'asc'
            },
        })

        return{
            message:'All inactive Centers',
            data:staff,
        };
    }

    async createCenter(data: CreateCenterDto){
        const existsCenter = await this.prisma.centers.findUnique({
            where:{
                phone:data.phone,
            },
            select:{
                id:true
            },
        });

        if(existsCenter){
            throw new ConflictException('Bu telefon raqami allaqachon mavjud!')
        }

        const hashPass = await argon.hash(data.password);

        
        const center = await this.prisma.centers.create({
            data:{
                ...data,
                password:hashPass,
            }
        })

        return {
            succes:true,
            message:"Center created!",
        }
    }

    async deleteCenter(id:number){
        const center = await this.prisma.centers.findUnique({
            where:{
                id:id,
            },
        });

        if(!center){
            throw new NotFoundException('Center topilmadi!');
        }

        if(center.status === 'inactive'){
            throw new ConflictException('Bu Center allaqachon inactive xolatda!')
        }

        const deletedCenter = await this.prisma.centers.update({
            where:{
                id:id,
            },
            data:{
                status:'inactive',
            },
        })

        return{
            message:'Staff faoliyati to`xtatildi!',
        };
    }
}
