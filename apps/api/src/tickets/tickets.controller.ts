import { Body, Controller, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { ReserveTicketDto } from "./dto/reserve-ticket.dto";
import { TicketsService } from "./tickets.service";

@Controller("tickets")
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post("reserve")
  reserve(@Body() dto: ReserveTicketDto) {
    return this.ticketsService.reserve(dto);
  }

  @Patch(":id/confirm")
  confirm(@Param("id", ParseIntPipe) id: number) {
    return this.ticketsService.confirm(id);
  }

  @Patch(":id/cancel")
  cancel(@Param("id", ParseIntPipe) id: number) {
    return this.ticketsService.cancel(id);
  }
}
