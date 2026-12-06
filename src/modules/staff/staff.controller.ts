import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { StaffService } from './staff.service.js';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { Roles } from '../../../generated/prisma/enums.js';
import { CreateStaffDto } from './dto/createStaff.dto.js';
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiProperty } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer'
import { format } from 'path';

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
    @ApiProperty({
        type: 'object',
        properties:{
            fullname:{type:"string"},
            role:{type:"string",enum:Roles},
            phone:{type:"string"},
            email:{type:"string"},
            birthday:{type:"string",format:"date-time"},
            password:{type:"string"},
            branch_id:{type:"number"},
            photo:{type:"string",format:"binary"}
        }
    })
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    @UseInterceptors(FileInterceptor("photo"))
    async createStaff(
        @Body() data: CreateStaffDto,
        @UploadedFile() file: Express.Multer.File,
        @Req() req: Request
    ) {
        return this.staffService.createStaff(data, req["user"])
    }
}
