import { Body, Controller, Get, Post, Req, UnsupportedMediaTypeException, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { TeachersService } from './teachers.service.js';
import { CreateTeacherDto } from './dto/createTeacher.dto.js';
import { FileInterceptor } from '@nestjs/platform-express';
import multer from 'multer';
import { extname, join } from 'path';
import { Gender, Roles } from '../../../generated/prisma/enums.js';
import { RolesGuard } from '../../common/decorators/roles.js';


@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Controller('teachers')
export class TeachersController {
    constructor(private readonly teacherService: TeachersService) { }

    @ApiOperation({ summary: `${Roles.creator}` })
    @RolesGuard(Roles.admin, Roles.creator)
    @Get("branchId")
    async getAllTeachers(@Req() req:Request){
        return this.teacherService.getAllTeachers(req["user"])
    }


    @ApiOperation({ summary: `${Roles.creator}` })
    @RolesGuard(Roles.creator)
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                fullname: { type: "string", example: "", description: "Ali Valiyev" },
                phone: { type: "string" },
                email: { type: "string" },
                birthdate: { type: "string", format: "date-time" },
                password: { type: "string" },
                gender: ({ type: "string", enum: Object.values(Gender) }),
                groupsIds: ({ type: "array" }),
                branch_id: { type: "number" },
                photo: { type: "string", format: "binary" }
            }
        }
    })
    @Post()
    @UseInterceptors(FileInterceptor("photo", {
        storage: multer.diskStorage({
            destination: join(process.cwd(), "src", "uploads"),
            filename: (req, file, cb) => {
                const fileName = Date.now() + extname(file.originalname)
                cb(null, fileName)
            }
        }),
        fileFilter: (req, file, cb) => {
            const allowFileTypes = [".jpg", "png", ".svg", ".webp", ".jpeg"]

            if (allowFileTypes.includes(extname(file.originalname))) {
                cb(new UnsupportedMediaTypeException(), false)
            }
            cb(null, true)
        }
    }))
    createTeacher(
        @Body() data: CreateTeacherDto,
        @Req() req: Request,
        @UploadedFile() file: Express.Multer.File
    ) {
        return this.teacherService.createTeacher(data, req['user'], file?.filename)
    }
}
