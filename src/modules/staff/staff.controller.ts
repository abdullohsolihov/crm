import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UnsupportedMediaTypeException, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { StaffService } from './staff.service.js';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { Roles } from '../../../generated/prisma/enums.js';
import { CreateStaffDto } from './dto/createStaff.dto.js';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiProperty } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer'
import { extname, format, join } from 'path';
import multer from 'multer';

@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Controller('staff')
export class StaffController {
    constructor(private readonly staffService: StaffService) { }

    @ApiOperation({
        summary: `${Roles.admin},${Roles.creator}`
    })
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    async GetStaff(
        @Param("branchId", ParseIntPipe) branchId: number,
        @Req() req: Request
    ) {
        return this.staffService.getStaff(branchId, req["user"])
    }





    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                fullname: { type: "string" },
                role: { type: "string", enum: Object.values(Roles) },
                phone: { type: "string" },
                email: { type: "string" },
                birthday: { type: "string", format: "date-time" },
                password: { type: "string" },
                branch_id: { type: "number" },
                photo: { type: "string", format: "binary" }
            }
        }
    })
    @RolesGuard(Roles.admin, Roles.creator)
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
            const allowFileTypes = [".jpg","png",".svg",".webp",".jpeg"]

            if(allowFileTypes.includes(extname(file.originalname))){
                cb(new UnsupportedMediaTypeException(),false)
            }
            cb(null,true)
        }
    }))
    async createStaff(
        @Body() data: CreateStaffDto,
        @Req() req: Request,
        @UploadedFile() file: Express.Multer.File
    ) {
        return this.staffService.createStaff(data, req["user"],file?.filename)
    }
}
