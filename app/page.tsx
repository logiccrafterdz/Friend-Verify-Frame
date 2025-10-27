'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Generator from '@/components/Generator'
import FrameWrapper from '@/components/FrameWrapper'

function PageContent() {
  const searchParams = useSearchParams()
  const userA = searchParams.get('userA')
  const userB = searchParams.get('userB')
  const state = searchParams.get('state') || 'initial'

  if (userA && userB) {
    return <FrameWrapper userA={userA} userB={userB} state={state as 'initial' | 'success'} />
  }

  return <Generator />
}

export default function Page() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
      </div>
    }>
      <PageContent />
    </Suspense>
  )
}