"use client"

import { CronJobScheduler } from "@/components/velocity/widgets/database-cloud/cron-job-scheduler"

export default function CronJobSchedulerDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <CronJobScheduler />
    </div>
  )
}
