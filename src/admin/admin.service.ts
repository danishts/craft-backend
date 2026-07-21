import { Injectable, UnauthorizedException } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import * as bcrypt from 'bcrypt';

import { JwtService } from '@nestjs/jwt';

import { Admin } from './entities/admin.entity';
import { CreateAdminDto } from './dto/create-admin.dto';



@Injectable()
export class AdminService {


  constructor(

    @InjectRepository(Admin)
    private adminRepository: Repository<Admin>,


    private jwtService: JwtService,

  ) {}





  // Create Admin
  async create(createAdminDto: CreateAdminDto) {


    const hashedPassword = await bcrypt.hash(

      createAdminDto.password,

      10

    );



    const admin = this.adminRepository.create({

      name: createAdminDto.name,

      email: createAdminDto.email,

      password: hashedPassword,

    });



    return this.adminRepository.save(admin);

  }







  // Get All Admins
  findAll() {

    return this.adminRepository.find();

  }







  // Login + JWT Token
  async login(email: string, password: string) {



    const admin = await this.adminRepository.findOne({

      where: { email },

    });




    if (!admin) {

      throw new UnauthorizedException(
        'Invalid email or password'
      );

    }




    const passwordMatch = await bcrypt.compare(

      password,

      admin.password

    );




    if (!passwordMatch) {

      throw new UnauthorizedException(
        'Invalid email or password'
      );

    }




    const payload = {

      id: admin.id,

      email: admin.email,

    };




    const token = this.jwtService.sign(payload);




    return {

      message: 'Login successful',

      access_token: token,

      admin: {

        id: admin.id,

        name: admin.name,

        email: admin.email,

      },

    };



  }



}