// app/contact/page.tsx
import Navbar from "@/components/Navbar"

export default function Contact() {
  return (
    <div>
      <Navbar />

      <div className="p-10 max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 mb-3"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-2 mb-3"
        />
        <textarea
          placeholder="Message"
          className="w-full border p-2 mb-3"
        />

        <button className="bg-black text-white px-4 py-2">
          Send
        </button>
      </div>
    </div>
  )
}