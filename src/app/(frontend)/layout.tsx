import React from 'react'
import './styles.css'

export const metadata = {
  title: 'Seed Protocol — Amelia Winger-Bearskin',
  description:
    'Seed Protocol: Dynamical Lunar Indigenous Time. A living archive of seed-pile variations and a collector-built Seed Bank Directory.',
  // Keep the artwork out of image search results.
  robots: { index: true, follow: true, noimageindex: true },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pontano+Sans:wght@400;600&family=Tenor+Sans&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{props.children}</body>
    </html>
  )
}
