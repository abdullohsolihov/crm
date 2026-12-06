import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { CreateBranchDto } from './dto/CreateBranch.dto.js';
import { BranchService } from './branch.service.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { Roles } from '../../../generated/prisma/enums.js';
import type { Request } from 'express';

@ApiBearerAuth()
@Controller('branches')
@UseGuards(AuthGuard, RoleGuard)
export class BranchController {
    constructor(private readonly branchServise: BranchService) { }

    @ApiOperation({
        summary: `${Roles.creator}`
    })
    @RolesGuard(Roles.creator)
    @Get()
    async getAllBranches(@Req() req : Request){
        return this.branchServise.getAllBranches(req["user"])
    }

    @ApiOperation({
        summary: `${Roles.creator}`
    })
    @RolesGuard(Roles.creator)
    @Post()
    async createBranch(
        @Req() req: Request,
        @Body() data: CreateBranchDto) {
        return this.branchServise.createBranch(data, req["user"]);
    }
}
