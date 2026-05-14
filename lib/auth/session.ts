import { cookies } from "next/headers";
import { prisma } from "../db";
import { generateToken, SESSION_COOKIE, sha256 } from "./utils";

export async function createSession(userId: string): Promise<void> {
      // Generate token dan hash-nya
    const token = generateToken()
    const tokenHash = sha256(token)

    //  session expired 30 hari kedepan
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

    // ini store session ke db
    await prisma.session.create({
        data:{
            userId,
            tokenHash,
            expiresAt,
        },
    })

    // Set cookie dengan token yang belum di-hash
    const cookieStore = await cookies()
    cookieStore.set(SESSION_COOKIE, token, {
        httpOnly: true, // Tidak bisa diakses oleh JavaScript
        secure: process.env.NODE_ENV === 'production', // HTTPS hanya di production
        sameSite: 'lax', // Perlindungan CSRF
        path: '/', // Berlaku untuk seluruh website
        expires: expiresAt, // Expire sesuai database
    })


}

// Menghapus session / logout
export async function deleteSession(): Promise<void> {
    const cookieStore = await cookies()
    const token = cookieStore.get(SESSION_COOKIE)?.value

    if (token){
        await prisma.session.deleteMany({
            where: { tokenHash: sha256(token) }
        })
    }
    
    // Clear cookie dengan meng-set expired date ke masa lalu
    cookieStore.set(SESSION_COOKIE, '', {
        path:'/',
        expires: new Date(0),
    })
}

export async function getCurrentUser(){
    const cookieStore = await cookies()
    const token = cookieStore.get(SESSION_COOKIE)?.value

    if(!token){
        return null
    }


      // Cari session di database berdasarkan hash token
    const session = await prisma.session.findUnique({
        where: { tokenHash: sha256(token) },
        include: {user:true}
    })

    if (!session){
        return null
    }

    // Hapus session yang expired dari database 
    if(session.expiresAt < new Date()){
        await prisma.session.delete({
            where: {id: session.id}
        })
        return null
    }

    return session.user
}