import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getDatabase } from 'firebase-admin/database'

if (!getApps().length) {
  initializeApp({
    credential: cert({
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: (process.env.FIREBASE_PRIVATE_KEY ?? '').replace(
        /\\n/g,
        '\n'
      ),
      projectId: 'portfolio-de2e7'
    }),
    databaseURL: 'https://portfolio-de2e7-default-rtdb.firebaseio.com'
  })
}

export default getDatabase()
