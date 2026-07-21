import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class JwtGuard implements CanActivate {


  constructor(
    private jwtService: JwtService,
  ) {}



  canActivate(context: ExecutionContext): boolean {


    const request = context
      .switchToHttp()
      .getRequest();



    const authHeader = request.headers.authorization;



    console.log("AUTH HEADER:", authHeader);



    if (!authHeader) {

      return false;

    }



    const token = authHeader.split(' ')[1];



    if (!token) {

      return false;

    }



    try {


      const user = this.jwtService.verify(token, {

        secret: 'craft_secret_key',

      });



      request.user = user;



      return true;



    } catch (error) {


      console.log(error);


      return false;


    }


  }


}