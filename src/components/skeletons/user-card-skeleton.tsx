import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function UserCardSkeleton() {
  return (
    <Card className="bg-card" >
      <CardContent className="p-6" >
        <div className="flex items-start gap-4" >
          <Skeleton className="h-14 w-14 rounded-full" />
          <div className="flex-1 space-y-2" >
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        < div className="mt-4 pt-4 border-t border-border" >
          <div className="flex items-center justify-between" >
            <div className="flex items-center gap-3" >
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-1" >
                <Skeleton className="h-7 w-14" />
                <Skeleton className="h-3 w-12" />
              </div>
            </div>
            <div className="space-y-1" >
              <Skeleton className="h-4 w-16 ml-auto" />
              <Skeleton className="h-3 w-14 ml-auto" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
