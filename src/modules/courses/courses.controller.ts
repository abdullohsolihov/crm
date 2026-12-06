import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service.js';
import { CreateCourseDto } from './dto/createCourse.dto.js';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { RoleGuard } from '../../common/guard/role-guard.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { Roles } from '../../../generated/prisma/enums.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Controller('courses')
export class CoursesController {
    constructor(private readonly courseService: CoursesService) { }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    async getCourses(
        @Param("branchId",ParseIntPipe) branchId : number,
        @Req() req:Request
    ){
        return this.courseService.getCourses(branchId,req["user"])
    }

    @ApiOperation({
        summary: `${Roles.admin}, ${Roles.creator}`
    })
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    async CreateCourse(
        @Body() data: CreateCourseDto,
        @Req() req: Request
    ) {
        return this.courseService.CreateCourse(data, req["user"])
    }
}
