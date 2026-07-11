import type { NextApiRequest, NextApiResponse } from 'next'
import db from '@/lib/firebase'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const slug = String(req.query.slug)

  if (req.method === 'POST') {
    const ref = db.ref('views').child(slug)
    const { snapshot } = await ref.transaction((currentViews: number | null) =>
      currentViews === null ? 1 : currentViews + 1
    )

    return res.status(200).json({ total: snapshot.val() })
  }

  if (req.method === 'GET') {
    const snapshot = await db.ref('views').child(slug).once('value')

    return res.status(200).json({ total: snapshot.val() })
  }
}
