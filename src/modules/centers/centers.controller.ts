import { Controller, Get, ParseIntPipe, Post, Body, Delete, Param, UseGuards } from '@nestjs/common';
import { CentersService } from './centers.service.js';
import { CreateCenterDto } from './dto/CenterCreate.dto.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guard/auth-guard.js';
import { Roles } from '../../../generated/prisma/enums.js';
import { RolesGuard } from '../../common/decorators/roles.js';
import { RoleGuard } from '../../common/guard/role-guard.js';

@Controller('centers')
@ApiBearerAuth()
export class CentersController { 
constructor(private centerServise: CentersService){ }

@UseGuards(AuthGuard,RoleGuard) 
@Get() 
@RolesGuard(Roles.admin)
getAllCenter(){
    return this.centerServise.getAllCenter();
}

@Get('all/delete')
@RolesGuard(Roles.superadmin) 
getAllDeleteCenter(){
    return this.centerServise.getAllDeleteCenter(); 
}


@Post()
@RolesGuard(Roles.superadmin)
createCenter(@Body() data: CreateCenterDto){
    return this.centerServise.createCenter(data);
}
 
@Delete(':id')
@RolesGuard(Roles.superadmin)
deleteCenter(@Param('id', ParseIntPipe) id: number){
    return this.centerServise.deleteCenter(id);
}
}
 