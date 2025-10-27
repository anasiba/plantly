import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import * as QuickActions from "expo-quick-actions";
import { Platform } from "react-native";
import { useQuickActionRouting } from "expo-quick-actions/router";


export default function RootLayout() {
    useQuickActionRouting();
    const router = useRouter();

    useEffect(() => {
        QuickActions.setItems([
            {
                title: "Add a plant",
                icon: Platform.OS === "ios" ? "symbol:leaf" : "leaf",
                id: "0",
                params: { href: "/new" },
            }
        ])

        const subscription = QuickActions.addListener((action) => {
            if (action.id === "add-plant") {
                router.push("/new");
            }
        });

    }, [router]);


    return (
        <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false, animation: 'fade' }} />
            <Stack.Screen
                name="onboarding"
                options={{
                    animation: 'fade',
                    headerShown: false,
                }}
            />
            <Stack.Screen
                name="new"
                options={{
                    presentation: "modal",
                    title: "New plant",
                }}
            />
        </Stack>
    );
}