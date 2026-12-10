'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { authClient } from '@/lib/auth-client'
import {
  errorClassName,
  fieldClassName,
  labelClassName,
  primaryButtonClassName,
} from '@/lib/ui-classes'

type AuthFormProps = {
  mode: 'sign-in' | 'sign-up'
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)
  const isSignUp = mode === 'sign-up'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    const name = String(form.get('name') ?? '').trim()

    setIsPending(true)
    setError(null)
    try {
      const result = isSignUp
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password })

      if (result.error) {
        setError(
          isSignUp
            ? 'تعذر إنشاء الحساب. تأكدي من البيانات وحاولي مرة أخرى'
            : 'البريد أو كلمة المرور غير صحيحة',
        )
        return
      }
      router.push('/admin')
      router.refresh()
    } catch {
      setError('تعذر الاتصال، حاولي مرة أخرى')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {isSignUp && (
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClassName}>
            الاسم
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className={fieldClassName}
          />
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className={labelClassName}>
          البريد الإلكتروني
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          dir="ltr"
          className={fieldClassName}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className={labelClassName}>
          كلمة المرور
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          dir="ltr"
          className={fieldClassName}
        />
        {isSignUp && (
          <p className="text-sm text-muted-foreground">لازم تكون 8 حروف على الأقل</p>
        )}
      </div>

      {error && (
        <p role="alert" className={errorClassName}>
          {error}
        </p>
      )}

      <button type="submit" disabled={isPending} className={`${primaryButtonClassName} w-full`}>
        {isPending ? 'لحظة...' : isSignUp ? 'إنشاء حساب' : 'تسجيل الدخول'}
      </button>
    </form>
  )
}
