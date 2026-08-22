import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    GithubAuthProvider,
    sendPasswordResetEmail,
    confirmPasswordReset,
    signOut
} from "firebase/auth";

export const useAuth = () => {
    const { $auth } = useNuxtApp();
    const user = useState('firebaseUser');

    const createUser = (email: string, password: string) => createUserWithEmailAndPassword($auth, email, password);
    const signIn = (email: string, password: string) => signInWithEmailAndPassword($auth, email, password);
    const signInGoogle = () => signInWithPopup($auth, new GoogleAuthProvider());
    const signInGithub = () => signInWithPopup($auth, new GithubAuthProvider());
    const sendEmail = (email: string) => sendPasswordResetEmail($auth, email);
    const resetPassword = (code: string, newPassword: string) => confirmPasswordReset($auth, code, newPassword);
    const signOutUser  = () => signOut($auth);

    return {
        user,
        createUser,
        signIn,
        signInGoogle,
        signInGithub,
        sendEmail,
        resetPassword,
        signOutUser
    };
};