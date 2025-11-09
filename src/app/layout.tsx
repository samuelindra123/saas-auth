import "./globals.css"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "AuthFlow – Modern Authentication for Modern Apps",
  description: "Developer-first authentication platform with passwordless, social, and enterprise login.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0F172A] text-slate-300 font-[Inter]">
        {children}
      </body>
    </html>
  )
}

