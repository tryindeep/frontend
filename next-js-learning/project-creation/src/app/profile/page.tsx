"use client"


import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

export default function Profile() {

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  console.log(router);
  console.log(pathname);
  console.log(searchParams.get('name'), "searchparams")

  function handleNavigation() {
    router.push("/")
  }
  
  return (
    <div>
      <h1>Profile Component</h1>
      <button onClick={handleNavigation}> Navigate to home page</button>
    </div>
  )
}
