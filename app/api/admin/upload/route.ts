import { put } from '@vercel/blob'
import { randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { isTrustedAppOrigin } from '@/lib/auth-origin'

const MAX_IMAGE_BYTES = 4 * 1024 * 1024
const EXTENSIONS_BY_TYPE: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })
  if (session?.user?.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!(await isTrustedAppOrigin(request))) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  let file: FormDataEntryValue | null
  try {
    file = (await request.formData()).get('file')
  } catch {
    return NextResponse.json({ error: 'Invalid upload' }, { status: 400 })
  }

  const extension =
    file instanceof File ? EXTENSIONS_BY_TYPE[file.type] : undefined
  if (
    !(file instanceof File) ||
    !extension ||
    file.size === 0 ||
    file.size > MAX_IMAGE_BYTES
  ) {
    return NextResponse.json(
      { error: 'Choose a JPEG, PNG, or WebP image up to 4 MB' },
      { status: 400 },
    )
  }

  try {
    const blob = await put(`products/${randomUUID()}.${extension}`, file, {
      access: 'public',
      contentType: file.type,
      addRandomSuffix: false,
    })
    return NextResponse.json({ url: blob.url })
  } catch (error) {
    console.error('[upload] product image upload failed', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
