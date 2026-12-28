import { initializeApp, getApps } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'

const firebaseConfig = {
  authDomain: 'nevoa-f40e4.firebaseapp.com',
  databaseURL: 'https://nevoa-f40e4-default-rtdb.firebaseio.com',
  projectId: 'nevoa-f40e4',
  storageBucket: 'nevoa-f40e4.appspot.com',
  messagingSenderId: '900278605367',
  appId: '1:900278605367:web:325ce39c897b29836151b2'
}

let auth: Auth | null = null

export function useFirebaseAuth(): Auth {
  if (!auth) {
    const { firebaseApiKey } = useRuntimeConfig().public
    const app = getApps().length === 0
      ? initializeApp({ ...firebaseConfig, apiKey: firebaseApiKey })
      : getApps()[0]
    auth = getAuth(app)
  }
  return auth
}
