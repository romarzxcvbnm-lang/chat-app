import { auth, db } from "@/config/firebase.config";
import { usePathname, useRouter } from "expo-router";
import { onAuthStateChanged, Unsubscribe } from "firebase/auth";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export const UserContext = createContext<any>(null);

interface Props {
    children: ReactNode
}

export function UserContextProvider({ children }: Props) {
    const [loading, setLoading] = useState(true);

    const hasInitialized = useRef(false);
    const router = useRouter();
    const pathName = usePathname();

    useEffect(() => {
        setLoading(true);
        let unsubscribeSnapshot: Unsubscribe | null = null;

        const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
            if (user?.uid) {
                const q = query(
                    collection(db, "users"), 
                    where("uid", "==", user.uid)
                );

                unsubscribeSnapshot = onSnapshot(q, (querySnapshot) => {
                    const document = querySnapshot.docs[0];

                    if(!hasInitialized.current) {
                        hasInitialized.current = true;

                        if ((!document || !document.data().isCompleted) && !pathName.split("/").includes("profile-setup")) {
                            router.replace("/profile-setup");
                        }
                        setLoading(false);
                    }
                });
            } else {
                if (!hasInitialized.current) {
                    hasInitialized.current = true;
                    setLoading(false);
                }
            }
        });

        return () => {
            if(unsubscribeSnapshot) unsubscribeSnapshot(); 
            unsubscribeAuth();
        }
    }, []);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <UserContext.Provider value={{}}>
            {children}
        </UserContext.Provider>
    );
}

export const useUser = () => useContext(UserContext);