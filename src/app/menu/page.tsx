// app/menu/page.tsx
import Navbar from "@/components/Navbar"
import { foods } from "@/data/food"
import FoodCard from "@/components/FoodCard"

export default function Menu() {
  return (
    <div>
      <Navbar />

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            name={food.name}
            price={food.price}
            image={food.image}
          />
        ))}
      </div>
    </div>
  )
}