"use client"

import { Badge } from "@/components/ui/badge"

type ApiUsageStatusProps = {
  remainingRequests: number
  totalLimit: number
  limitReached?: boolean
}

export function ApiUsageStatus({
  remainingRequests,
  totalLimit,
  limitReached = false,
}: ApiUsageStatusProps) {
  const safeRemaining = Math.max(remainingRequests, 0)

  return (
    <div className="text-center space-y-2">
      <Badge variant="outline" className="text-sm px-3 py-1">
        {safeRemaining} / {totalLimit} requests left today
      </Badge>
      {limitReached && (
        <p className="text-sm text-red-600">
          Daily limit reached. Try again tomorrow or login for more access.
        </p>
      )}
      {limitReached && (
        <p className="text-xs text-purple-700 font-medium">
          Upgrade to premium for unlimited requests.
        </p>
      )}
    </div>
  )
}
