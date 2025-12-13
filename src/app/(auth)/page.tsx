import LoginInterface from "@/src/components/auth/Login";
import LoginSkeleton from "@/src/components/auth/LoginSkeleton";

export interface LoginProps {
    isLoading: boolean
}
export default function LoginPage({isLoading}: LoginProps){
    return isLoading ? <LoginSkeleton/> : <LoginInterface/>
}

