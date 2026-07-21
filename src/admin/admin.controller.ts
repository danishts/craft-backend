import { Controller, Post, Get, Body, UseGuards } from '@nestjs/common';

import { AdminService } from './admin.service';

import { CreateAdminDto } from './dto/create-admin.dto';

import { JwtGuard } from '../auth/jwt.guard';



@Controller('admin')
export class AdminController {


  constructor(
    private readonly adminService: AdminService,
  ) {}



  // Create Admin
  @Post()
  create(
    @Body() createAdminDto: CreateAdminDto,
  ) {

    return this.adminService.create(createAdminDto);

  }



  // Login Admin
  @Post('login')
  login(
    @Body()
    body: {
      email: string;
      password: string;
    },
  ) {

    return this.adminService.login(
      body.email,
      body.password,
    );

  }



  // Get All Admins (Protected)
  @Get()
  @UseGuards(JwtGuard)
  findAll() {

    return this.adminService.findAll();

  }


}