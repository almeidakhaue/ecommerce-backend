import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'aws-0-sa-east-1.pooler.supabase.com',
      port: +'5432',
      database: 'postgres',
      username: 'postgres.ndiegnjltzhayjxpzrfu',
      password: 'unimater332373', 
    }),
  ],
})
  
export class AppModule {}
 