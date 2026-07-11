import type { NextApiRequest, NextApiResponse } from 'next'
import db from '@/lib/firebase'

export default async function handler(
  _req: NextApiRequest,
  res: NextApiResponse
) {
  const snapshot = await db.ref('views').once('value')
  const views: Record<string, number> = snapshot.val() ?? {}
  const allViews = Object.values(views).reduce(
    (total, value) => total + value,
    0
  )

  return res.status(200).json({ total: allViews })
}
