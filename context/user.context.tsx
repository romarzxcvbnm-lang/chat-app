import { auth, db } from "@/config/firebase.config";
import { usePathname, useRouter } from "expo-router";
import { onAuthStateChanged, Unsubscribe, User } from "firebase/auth";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export const UserContext = createContext<any>(null);

interface Props {
    children: ReactNode
}

export function UserContextProvider({ children }: Props) {
    const [user, setUser] = useState<User>();
    const router = useRouter();
    const pathName = usePathname();

    useEffect(() => {
        // signOut(auth);
        let unsubscribeSnapshot: Unsubscribe | null = null;

        const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            if (user?.uid) {
                const q = query(collection(db, "users"), where("uid", "==", user.uid));
                unsubscribeSnapshot = onSnapshot(q, (querySnapshot) => {
                    const doc = querySnapshot.docs[0];

                    if (!doc || !doc.data().isCompleted) {
                        router.replace("/profile-setup");
                    }
                });
                setUser(user);
            }
        });

        return () => {
            if(unsubscribeSnapshot) unsubscribeSnapshot(); 
            unsubscribeAuth();
        }
    }, [router]);

    return (
        <UserContext.Provider value={{}}>
            {children}
        </UserContext.Provider>
    );
}

export const useUser = () => useContext(UserContext);