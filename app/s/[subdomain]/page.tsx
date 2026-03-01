import Nav from "@/app/component/nav"
import { db } from "@/db"
import { blogType } from "@/db/schema"
import { rootDomain } from "@/middleware"
import { clerkClient } from "@clerk/nextjs/server"
import { eq } from "drizzle-orm"
import Link from "next/link"


interface Params {
    subdomain: string
}
export default async function HomePage({ params }: { params: Params }) {
    const { subdomain } = await params

    const client = await clerkClient()
    const org = await client.organizations.getOrganization({
        slug: subdomain,
    })

    const orgID = org.id

    const allBlogs = await db.select().from(blogType).where(eq(blogType.orgId, orgID))
    console.log("ALL BLOGS:", allBlogs)
    console.log("Current orgID:", orgID)

    return (
        <div>
            <Nav />
            {allBlogs.length < 1 ? (
                <div>No Blogs yet

                    
                </div>
            ) : (
                <>
                    {allBlogs.map((blog) => (
                        <div key={blog.id}>
                            <h2>{blog.title}</h2>
                            <p>{blog.body}</p>
                        </div>
                    ))}

                </>
            )
            }
        </div >
    )

}
