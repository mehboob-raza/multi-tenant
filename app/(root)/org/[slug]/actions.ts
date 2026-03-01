'use server'

import { blogType, createBlogType } from "@/db/schema"
import { db } from '@/db'

export const createBlog = async (payload: createBlogType) => {
    const [result] = await db.insert(blogType).values(payload).returning({
        id: blogType.id,
    })
    return result.id
}

