'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'
import { secondaryButtonClassName } from '@/lib/ui-classes'

export function SignOutButton() {
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)
    await authClient.signOut()
    router.push('/admin/sign-in')
    router.refresh()
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={isSigningOut}
      className={`${secondaryButtonClassName} shrink-0 text-sm`}
    >
      {isSigningOut ? 'جاري الخروج...' : 'تسجيل الخروج'}
    </button>
  )
}
