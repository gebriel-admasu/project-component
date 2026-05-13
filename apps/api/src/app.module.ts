import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { EventsModule } from "./events/events.module";
import { TicketsModule } from "./tickets/tickets.module";

@Module({
  imports: [AuthModule, EventsModule, TicketsModule],
})
export class AppModule {}
