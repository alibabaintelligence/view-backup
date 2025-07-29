import { CONSOLE } from "@/logger/console";
import { IToken } from "@/shared/interfaces/token.interfaces";
import jwt_decode from "jwt-decode";

export function getCookie(name: string) {
    const value = `; ${document.cookie}`;
    const parts: string[] = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
}

export const isTokenValid = (token: string): boolean => {
    try {
        const decodedToken: IToken = jwt_decode<IToken>(token);
        if (decodedToken === null || decodedToken === undefined) return false;

        const dateNow = new Date().getTime();
        return dateNow < decodedToken.exp * 1000;
    } catch (error: any) {
        CONSOLE.error(error, "isTokenValid");
        return false;
    }
}
