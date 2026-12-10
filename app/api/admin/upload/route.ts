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

// The browser-supplied MIME type is not trusted; the file bytes must match it.
async function hasImageSignature(file: File, extension: string) {
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const matchesAt = (signature: number[], offset = 0) =>
    signature.every((byte, index) => header[offset + index] === byte)

  if (extension === 'jpg') return matchesAt([0xff, 0xd8, 0xff])
  if (extension === 'png') {
    return matchesAt([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  }
  return matchesAt([0x52, 0x49, 0x46, 0x46]) && matchesAt([0x57, 0x45, 0x42, 0x50], 8)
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

  if (!(await hasImageSignature(file, extension))) {
    return NextResponse.json(
      { error: 'The file content does not match an image type' },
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
