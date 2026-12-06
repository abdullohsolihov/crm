import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { CreatorService } from './creator.service.js';
import { CreateCreatorDto } from './dto/createCretor.dto.js';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { Roles } from '../../../generated/prisma/enums.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('creator')
@UseGuards(AuthGuard, RoleGuard)
export class CreatorController {
    constructor(private readonly creatorServise: CreatorService) { }


    @ApiOperation({ summary: `${Roles.superadmin}` })
    @RolesGuard(Roles.superadmin)
    @Get()
    async getAllCreators() {
        return this.creatorServise.getAllCreators();
    }

    @ApiOperation({ summary: `${Roles.superadmin}` })
    @RolesGuard(Roles.superadmin)
    @Post(":centerId")
    async createCreator(
        @Param("centerId", ParseIntPipe) centerId: number,
        @Body() data: CreateCreatorDto) {
        return this.creatorServise.createCreator(data, centerId);
    }
}
