import React from "react";

export function SkeletonBox({ className = "", ...props }) {
  return (
    <div
      className={`bg-gray-200 animate-pulse rounded ${className}`}
      {...props}
    />
  );
}

export function TicketSkeleton() {
  return (
    <div className="flex items-center p-4 border-b border-gray-200">
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-4">
              <SkeletonBox className="w-16 h-4" />
              <div className="flex-1 min-w-0">
                <SkeletonBox className="h-4 w-3/4 mb-2" />
                <SkeletonBox className="h-3 w-full" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <SkeletonBox className="w-20 h-6 rounded-full" />
            <SkeletonBox className="w-24 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TicketListSkeleton({ count = 10 }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                <SkeletonBox className="h-4 w-8" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <SkeletonBox className="h-4 w-12" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                <SkeletonBox className="h-4 w-16" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-36">
                <SkeletonBox className="h-4 w-20" />
              </th>
            </tr>
          </thead>
        </table>
      </div>
      <div className="h-96 overflow-auto">
        {Array.from({ length: count }).map((_, i) => (
          <TicketSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function TicketDetailSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
            <div>
              <SkeletonBox className="h-8 w-32 mb-2" />
              <SkeletonBox className="h-4 w-48" />
            </div>
            <div className="flex gap-3">
              <SkeletonBox className="h-10 w-32" />
              <SkeletonBox className="h-10 w-24" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <SkeletonBox className="h-4 w-12" />
              <SkeletonBox className="h-10 w-full" />
            </div>
            <div className="space-y-2">
              <SkeletonBox className="h-4 w-16" />
              <SkeletonBox className="h-10 w-full" />
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <SkeletonBox className="h-4 w-20" />
            <SkeletonBox className="h-10 w-full" />
          </div>

          <div className="space-y-2 mb-6">
            <SkeletonBox className="h-4 w-24" />
            <SkeletonBox className="h-32 w-full" />
          </div>

          <div className="border-t border-gray-200 pt-6">
            <SkeletonBox className="h-6 w-32 mb-4" />
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-3">
                  <SkeletonBox className="w-8 h-8 rounded-full" />
                  <div className="flex-1">
                    <SkeletonBox className="h-4 w-24 mb-2" />
                    <SkeletonBox className="h-3 w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
