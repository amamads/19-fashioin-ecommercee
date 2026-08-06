'use server'

import db from ".."

export const fetchUsersIds = async () => await db.user.findMany({ select: { id: true } });

export const fetchUserWithCartById =
    async (id: string) => await db.user.findFirst({ where: { id } ,include:{cart:true}})