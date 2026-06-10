import { Module } from '@nestjs/common'
import { AccreditationsModule } from './accreditations/accreditations.module'

@Module({
  imports: [AccreditationsModule],
})
export class AppModule {}
