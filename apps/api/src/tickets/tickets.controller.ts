import { Body, Controller, Post } from "@nestjs/common";
import { ReserveTicketDto } from "./dto/reserve-ticket.dto";
import { TicketsService } from "./tickets.service";

@Controller("tickets")
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post("reserve")
  reserve(@Body() dto: ReserveTicketDto) {
    return this.ticketsService.reserve(dto);
  }
}
