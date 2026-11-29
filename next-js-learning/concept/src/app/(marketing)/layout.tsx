import Link from 'next/link'
import React from 'react'

export default function MarketLayout({children} : {children : React.ReactNode}) {
  return (
    <div>
        <h2>Marketing layout </h2>
        <header>
            <nav>
                <Link href="/">Home</Link>
                <Link href="/contact"> contact</Link>
                <Link href="/about"> about</Link>
            </nav>
        </header>
        <main>
            {children}
        </main>
    </div>
  )
}
