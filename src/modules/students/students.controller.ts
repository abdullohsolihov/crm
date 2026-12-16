import { Body, Controller, Get, Post, Req, UnsupportedMediaTypeException, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { StudentsService } from './students.service.js';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { Gender, Roles } from '../../../generated/prisma/enums.js';
import multer from 'multer';
import { extname, join } from 'path';
import { CreateStudentDto } from './dto/CreateStudent.dto.js';


@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Controller('students')
export class StudentsController {
    constructor(private readonly studentService: StudentsService) { }

    @ApiOperation({ summary: `${Roles.creator},${Roles.admin}` })
    @RolesGuard(Roles.creator, Roles.admin)
    @Get()
    async getAllStudents(@Req() req: Request) {
        return this.studentService.getAllStudents(req["user"])
    }


    @ApiOperation({ summary: `${Roles.creator},${Roles.admin}` })
    @RolesGuard(Roles.creator, Roles.admin)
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

    async creteStudent(
        @Body() data: CreateStudentDto,
        @Req() req: Request,
        @UploadedFile() file?: Express.Multer.File
    ) {
        return this.studentService.createStudent(data, req["user"], file?.filename)
    }
}
