import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { RoomsService } from './rooms.service.js';
import { CreateRomDto } from './dto/createRooms.dto.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from '../../../generated/prisma/enums.js';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import type { Request } from 'express';


@ApiBearerAuth()
@Controller('rooms')
@UseGuards(AuthGuard, RoleGuard)
export class RoomsController {
    constructor(private readonly roomService: RoomsService) { }

    @RolesGuard(Roles.admin, Roles.creator)
    @ApiOperation({
        summary: `${Roles.admin},${Roles.creator}`
    })
    @Get(":branchId")
    async getAllRooms(
        @Req() req: Request,
        @Param("branchId", ParseIntPipe) branchId: number) {
        return this.roomService.getAllRooms(branchId,req["user"])
    }


    @RolesGuard(Roles.admin, Roles.creator)
    @ApiOperation({
        summary: `${Roles.admin},${Roles.creator}`
    })
    @Post(":branchId")
    async createRoom(
        @Req() req: Request,
        @Param("branchId", ParseIntPipe) branchId: number,
        @Body() data: CreateRomDto) {
        return this.roomService.crerateRoom(data, branchId, req["user"]);
    } 
}
 