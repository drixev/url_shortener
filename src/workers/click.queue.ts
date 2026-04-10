import { Queue } from "bullmq";
import { getRedis } from "../lib/redis";

export const clickQueue = new Queue("clicks", {
  connection: getRedis(),
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 1000,
    },
    removeOnComplete: true,
    removeOnFail: false,
  },
});
