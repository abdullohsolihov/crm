import { Controller, Get, ParseIntPipe, Post, Body, Delete, Param, UseGuards, Put } from '@nestjs/common';
import { CentersService } from './centers.service.js';
import { CreateCenterDto } from './dto/CenterCreate.dto.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { Roles } from '../../../generated/prisma/enums.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { UpdataCenterDto } from './dto/CenterUpdate.dto.js';

@Controller('centers')
@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)

export class CentersController {
    constructor(private centerServise: CentersService) { }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @Get()
    @RolesGuard(Roles.superadmin)
    getAllCenter() {
        return this.centerServise.getAllCenter();
    }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @RolesGuard(Roles.superadmin)
    @Get('all/delete')
    getAllDeleteCenter() {
        return this.centerServise.getAllDeleteCenter();
    }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @RolesGuard(Roles.superadmin)
    @Post()
    createCenter(@Body() data: CreateCenterDto) {
        return this.centerServise.createCenter(data);
    }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @RolesGuard(Roles.superadmin)
    @Put(":centerId")
    async updateCenter(
        @Param("centerId",ParseIntPipe) id : number,
        @Body() data : UpdataCenterDto){
        return this.centerServise.updateCenter(id,data)
    }


    @ApiOperation({ summary: `${Roles.superadmin}` })
    @RolesGuard(Roles.superadmin)
    @Delete(':id')
    deleteCenter(@Param('id', ParseIntPipe) id: number) {
        return this.centerServise.deleteCenter(id);
    }
} 
