import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { GroupsService } from './groups.service.js';
import { CreateGroupDto } from './dto/CreateGroup,dto.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { Roles } from '../../../generated/prisma/enums.js';

@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Controller('groups')
export class GroupsController {
    constructor(private readonly groupService: GroupsService) { }

    @ApiOperation({ summary: `${Roles.creator},${Roles.admin}` })
    @RolesGuard(Roles.creator, Roles.admin)
    @Get("all")
    async getAllGroups(
        @Req() req:Request
    ){
        return this.groupService.getAllGroups(req["user"])
    }



    @ApiOperation({ summary: `${Roles.creator},${Roles.admin}` })
    @RolesGuard(Roles.creator, Roles.admin)
    @Post()
    async createGroup(
        @Body() data: CreateGroupDto,
        @Req() req: Request
    ) {
        return this.groupService.createGroup(data, req["user"])
    }
}
