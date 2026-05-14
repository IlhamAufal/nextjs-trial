import { redirect } from "next/navigation";
import { getCurrentUser } from "./session";

export async function authIsRequired() {
    const user = await getCurrentUser();

    // kalo usernya belum login
    if(!user){
        redirect('/sign-in')
    }

    return user;
}

export async function authIsNotRequired() {
    const user = await getCurrentUser()
    // kalo user udah login
    if(user){
        redirect('/dashboard');
    }
}
