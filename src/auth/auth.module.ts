import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';


@Module({

  imports: [

    JwtModule.register({

      secret: 'craft_secret_key',

      signOptions: {
        expiresIn: '1d',
      },

    }),

  ],


  exports: [
    JwtModule
  ]

})

export class AuthModule {}