import Image from "next/image"

type Props = {
  name: string
  price: string
  image: string
}

export default function FoodCard({ name, price, image }: Props) {
  return (
    <div className="border rounded-xl p-4 shadow hover:scale-105 transition">
      <Image
        src={image}
        alt={name}
        width={400}
        height={200}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-lg font-bold mt-2">{name}</h2>
      <p className="text-gray-600">{price}</p>
    </div>
  )
}