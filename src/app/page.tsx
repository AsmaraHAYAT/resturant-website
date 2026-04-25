// app/page.tsx
import Navbar from "@/components/Navbar"

export default function Home() {
  return (
    <div>
      <Navbar />

      <section className="text-center p-10">
        <h1 className="text-4xl font-bold">Welcome to Our Restaurant</h1>
        <p className="mt-4 text-gray-600">
          Delicious food, delivered fast 🍔
        </p>
      </section>
    </div>
  )
}