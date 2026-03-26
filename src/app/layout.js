import './globals.css'

export const metadata = {
  title: 'TowerWatch - Network Surveillance for Tower Operators',
  description: 'Simplifying SNMP network monitoring for regional and independent tower operators in Texas and Oklahoma',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-dark">
        {children}
      </body>
    </html>
  )
}
