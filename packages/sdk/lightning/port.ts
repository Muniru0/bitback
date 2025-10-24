export interface LightningPort {
  createInvoice(params: {
    amountSats: number;
    memo?: string;
    expirySec?: number;
  }): Promise<{ bolt11: string; rHash: string }>;

  // Consider returning an unsubscribe for cleanup:
  subscribeSettled(
    rHash: string,
    cb: (settled: boolean) => void
  ): Promise<() => void>;
}
