import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/useUserStore";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../api/auth";
import { saveTokens } from "../utils/token";

export function useRegister() {
    const navigate = useNavigate()
    const setUser = useUserStore((state) => state.setUser)

    return useMutation({
        mutationFn: registerUser,
        onSuccess: (data) => {
            saveTokens(data.accessToken, data.refreshToken)
            setUser(data.user)
            navigate('/')
        }
    })
}