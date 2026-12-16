import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateGroupDto } from './dto/CreateGroup,dto.js';
import { group } from 'console';

@Injectable()
export class GroupsService {
    constructor(private prisma: PrismaService) { }

    async getAllGroups(user: { branch_id: number }) {
        let allFroups = await this.prisma.groups.findMany({
            where: {
                branch_id: user.branch_id,
                status: "active"
            }
        })

        return {
            succes: true,
            data: allFroups
        }
    }


    async createGroup(data: CreateGroupDto, user: { branch_id: number, id: number }) {

        const existCourse = await this.prisma.courses.findFirst({
            where: {
                id: data.cource_id,
                branch_id: user.branch_id,
                status: "active"
            }
        })

        if (!existCourse) {
            throw new NotFoundException("Course not found with this id!")
        }

        const existGroup = await this.prisma.groups.findFirst({
            where: {
                name: data.name,
                branch_id: user.branch_id
            }
        })

        if (existGroup) {
            throw new ConflictException("Group name alredy exist with this branch!")
        }

        let curren_date = new Date().getTime()
        let start_date = new Date(data.start_date).getTime()

        if (curren_date < start_date) {
            throw new BadRequestException("Invalid start_date")
        }

        let existRoom = await this.prisma.rooms.findFirst({
            where: {
                id: data.room_id,
                branch_id: user.branch_id
            }
        })

        if (!existRoom) {
            throw new NotFoundException("Room not foundn with this branch!")
        }

        let roomGroups = await this.prisma.groups.findMany({
            where: {
                room_id: data.room_id,
                branch_id:user.branch_id,
                week_days: {
                    hasSome: data.week_days
                }
            }
        })

        function getMinutes(time: string) {
            const [hours, minutes] = time.split(":").map(Number)
            return hours * 60 + minutes
        }

        let start = getMinutes(data.start_time)
        let end = start + (existCourse.duration_hours)

        const aviabletime =await Promise.all(roomGroups.map(async (group) =>{

            const cource = await this.prisma.courses.findFirst({
                where:{
                    id:group.course_id
                },
                select:{
                    duration_hours:true
                }
            });

            if(!cource){
                throw new NotFoundException("Cource not found")
            }

            const existStart = getMinutes(group.start_time);
            const existEnd = existStart + (cource.duration_hours);

            return start <= existEnd && end >= existStart;
        })
    );

    const isRoomBusy = aviabletime.some(Boolean);

    if(isRoomBusy){
        throw new ConflictException("Room is already booked at this time")
    }


          



         



        await this.prisma.groups.create({
            data: {
                name: data.name,
                branch_id: user.branch_id,
                created_by: user.id,
                course_id: data.cource_id,
                room_id: data.room_id,
                start_time: data.start_time,
                start_date: new Date(data.start_date),
                week_days: data.week_days,
                teachersGroups: {
                    create: data.teacherIds?.map((teacher) => ({
                        teacher_id: teacher
                    }))
                },
                groupStudents: {
                    create: data.studentIds?.map((student) => ({
                        student_id: student
                    }))
                }
            }
        })

        return {
            succes: true,
            message: "Group created!"
        }
    }
}
