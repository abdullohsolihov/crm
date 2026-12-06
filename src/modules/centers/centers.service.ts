import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateCenterDto } from './dto/CenterCreate.dto.js';
import  argon  from "argon2";
import { UpdataCenterDto } from './dto/CenterUpdate.dto.js';

@Injectable()
export class CentersService {
    constructor(private prisma:PrismaService){}

    async getAllCenter(){
        const center = await this.prisma.centers.findMany({
            where:{
                status:'active',
            },
            orderBy:{
                id:'asc',
            },
            select:{
                id:true,
                name:true,
                status:true,
                created_at:true,
            }
        });

        return{
            message:'All Centers',
            data:center,
        };
    }

        async getAllDeleteCenter(){
        const center = await this.prisma.centers.findMany({
            where:{
                status:'inactive'
            },
            orderBy:{
                id:'asc'
            },
        })

        return{
            message:'All inactive Centers',
            data:center,
        };
    }

    async createCenter(data: CreateCenterDto){
        
        const center = await this.prisma.centers.create({
            data:{
                ...data,
            }
        })

        return {
            succes:true,
            message:"Center created!",
            data:center
        }
    }

    async updateCenter(id:number, data:UpdataCenterDto){
        const existCenter = await this.prisma.centers.findUnique({
            where:{
                id:id,
                status:"active"
            }
        })

        if(!existCenter){
            throw new NotFoundException("Center not found!")
        }

        const centerupdate = await this.prisma.centers.update({
            where:{
                id:id
            },
            data:data
        })

        return {
            succes:true,
            message:"Center update!",
            new_date:centerupdate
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
            message:'Center faoliyati to`xtatildi!',
            data:deletedCenter
        };
    }
}
