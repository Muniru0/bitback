import { Controller, Post, Body, UseGuards } from "@nestjs/common";
import { TransactionsService } from "./transactions.service";
import { AuthGuard } from "../auth/auth.guard";
import type { txDTO } from "./transactions.service";

@Controller("transactions")
@UseGuards(AuthGuard)
export class TransactionsController {
  constructor(private readonly txService: TransactionsService) {}

  @Post()
  async create(@Body() body: txDTO) {
    return this.txService.createTransaction(body);
  }

  @Post("confirm")
  async confirm(@Body() body: txDTO) {
    return this.txService.markAsPaid(body.paymentHash);
  }
}
