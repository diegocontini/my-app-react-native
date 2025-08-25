import { router } from "expo-router";
import { useEffect } from "react";

export default function Redirect() {
    useEffect(() => {
        router.replace('/home');
    }, []);

    return null;
}