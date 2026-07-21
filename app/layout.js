export const metadata = {
  title: 'HackerVibecode - AI Website Builder',
  description: 'Build websites with AI in multiple languages'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
