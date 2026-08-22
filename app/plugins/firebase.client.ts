import {initializeApp, getApps} from "firebase/app";
import {getAuth, onAuthStateChanged} from "firebase/auth";
import type {User} from 'firebase/auth'

export default defineNuxtPlugin(() => {
    const firebaseConfig = {
        apiKey: "AIzaSyAtfZU9tTGnCoaFvVr0ZQu1hhgNb3m_p2M",
        authDomain: "nevoa-f40e4.firebaseapp.com",
        databaseURL: "https://nevoa-f40e4-default-rtdb.firebaseio.com",
        projectId: "nevoa-f40e4",
        storageBucket: "nevoa-f40e4.appspot.com",
        messagingSenderId: "900278605367",
        appId: "1:900278605367:web:325ce39c897b29836151b2"
    };

    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

    const auth = getAuth(app);
    const firebaseUser = useFirebaseUser()

    // Escuta alterações de login/logout em tempo real
    onAuthStateChanged(auth, async (user) => {
        firebaseUser.value = user;

        if (user) {
            await $fetch('/api/profile', {
                method: 'POST',
                body: user
            }).catch(() => {
                console.log('firebase error');
            });
        }
    });

    console.log(firebaseUser.value);
    console.log(auth);

    return {
        provide: {
            auth
        }
    };
});