// app/about/page.tsx
import Navbar from "@/components/Navbar"

export default function About() {
  return (
    <div>
      <Navbar />

      <div className="p-10 text-center">
        <h1 className="text-3xl font-bold">About Us</h1>
        <p className="mt-4 text-gray-600">
          We serve the best food with love ❤️
        </p>
      </div>
    </div>
  )
}