import { Controller, Get, Post, Body, Req, UseGuards } from "@nestjs/common";
import { RewardsService } from "./rewards.service";
import { AuthGuard } from "../auth/auth.guard";
import type { AuthRequest } from "../types/auth";

@Controller("rewards")
@UseGuards(AuthGuard)
export class RewardsController {
  constructor(private readonly rewardsService: RewardsService) {}

  @Post("claim")
  async claim(@Req() req: AuthRequest) {
    return this.rewardsService.claimReward(req.user.id);
  }

  @Get("balance")
  async balance(@Req() req: AuthRequest) {
    return this.rewardsService.getRewardBalance(req.user.id);
  }
}
