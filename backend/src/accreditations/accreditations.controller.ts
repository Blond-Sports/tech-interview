import { Controller, Get, Patch, Param, Query } from '@nestjs/common'
import { AccreditationsService } from './accreditations.service'

@Controller()
export class AccreditationsController {
  constructor(private readonly accreditationsService: AccreditationsService) {}

  @Get('events/:id')
  getEvent(@Param('id') id: string) {
    return this.accreditationsService.findEvent(id)
  }

  @Get('accreditations')
  findAll(@Query('eventId') eventId: string) {
    return this.accreditationsService.findByEvent(eventId)
  }

  @Patch('accreditations/:id/approve')
  approve(@Param('id') id: string) {
    return this.accreditationsService.approve(id)
  }
}
