import { Injectable, NotFoundException } from '@nestjs/common'
import { MOCK_ACCREDITATIONS, MOCK_EVENT } from './mock-data'
import type { AccreditationRequest } from './dto/accreditation.dto'

@Injectable()
export class AccreditationsService {
  private accreditations: AccreditationRequest[] = JSON.parse(
    JSON.stringify(MOCK_ACCREDITATIONS)
  )

  async findByEvent(eventId: string): Promise<AccreditationRequest[]> {
    await this.delay(300)
    return this.accreditations.filter((a) => a.eventId === eventId)
  }

  async approve(id: string): Promise<AccreditationRequest> {
    await this.delay(400)
    const accreditation = this.accreditations.find((a) => a.id === id)
    if (!accreditation) throw new NotFoundException(`Accreditation ${id} not found`)
    if (accreditation.status !== 'pending') {
      throw new Error(`Cannot approve accreditation with status ${accreditation.status}`)
    }
    accreditation.status = 'approved'
    return accreditation
  }

  async findEvent(eventId: string) {
    await this.delay(200)
    if (MOCK_EVENT.id !== eventId) throw new NotFoundException(`Event ${eventId} not found`)
    return MOCK_EVENT
  }

  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }
}
