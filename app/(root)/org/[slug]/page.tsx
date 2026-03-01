'use client'
import Nav from '@/app/component/nav'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import React, { useState } from 'react'
import { createBlog } from './actions'
import { useOrganization } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { rootDomain } from '@/middleware'
import Link from 'next/link'

const OrgLandingPage = () => {
    const [blogContent, setBlogContent] = useState('')
    const [blogTitle, setBlogTitle] = useState('')
    const selectedOrg = useOrganization()
    const router = useRouter()


    const handleCreateBlog = async () => {
        if (!selectedOrg?.organization?.id) return
        await createBlog({
            body: blogContent.trim(),
            title: blogTitle,
            orgId: selectedOrg?.organization?.id
        })
        setBlogContent('')
        setBlogTitle('')

        // Redirect to subdomain
        router.push(`${selectedOrg.organization.slug}.${rootDomain}`)
    }
    return (
        <main>
            <Nav />
            <Input value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} placeholder=' Blog Title' />
            <Textarea value={blogContent} onChange={(e) => setBlogContent(e.target.value)} placeholder='Enter Your Blog Content' />
            <Button onClick={handleCreateBlog}>Create Blog</Button>
            {selectedOrg && <Link href={`${selectedOrg?.organization?.slug}.${rootDomain}`}>  <Button>View Blogs</Button></Link>}
        </main>
    )
}

export default OrgLandingPage