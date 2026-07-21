




// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { ConfigModule } from '@nestjs/config';

// import { AdminModule } from './admin/admin.module';
// import { UpholsteryQuotesModule } from './upholstery-quotes/upholstery-quotes.module';
// import { PillowOrdersModule } from './pillow-orders/pillow-orders.module';
// import { FabricManagementModule } from './fabric-management/fabric-management.module';


// @Module({
//   imports: [

//     ConfigModule.forRoot({
//       isGlobal: true,
//     }),


//     TypeOrmModule.forRoot({

//       type: 'postgres',

//       url: process.env.DATABASE_URL,

//       autoLoadEntities: true,

//       synchronize: true,

//       ssl: {
//         rejectUnauthorized: false,
//       },

//     }),


//     AdminModule,

//     UpholsteryQuotesModule,

//     PillowOrdersModule,

//     FabricManagementModule,

//   ],
// })
// export class AppModule {}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { AdminModule } from './admin/admin.module';
import { UpholsteryQuotesModule } from './upholstery-quotes/upholstery-quotes.module';
import { PillowOrdersModule } from './pillow-orders/pillow-orders.module';
import { FabricManagementModule } from './fabric-management/fabric-management.module';


@Module({
  imports: [

    ConfigModule.forRoot({
      isGlobal: true,
    }),


    TypeOrmModule.forRoot({

      type: 'postgres',

      url: process.env.DATABASE_URL,

      autoLoadEntities: true,

      // local me true, live me false karna hai
      synchronize: true,

      ssl: {
        rejectUnauthorized: false,
      },

    }),


    AdminModule,

    UpholsteryQuotesModule,

    PillowOrdersModule,

    FabricManagementModule,

  ],
})
export class AppModule {}