'use client'

import { OrganizationSwitcher, UserButton } from '@clerk/nextjs'
import React from 'react'

const Nav = () => {
  return (
    <nav className='p-4 flex items-center justify-between'>
      <div>
        <h1 className='font-semibold text-2xl'>Blog Application</h1>
      </div>
      <div className='flex gap-2 items-center justify-center'>

        {/* afterSelectOrganizationUrl='/org/:slug' */}
        <OrganizationSwitcher  />
        <UserButton />
      </div>
    </nav>
  )
}

export default Nav