import { use, useState } from "react";
import Meal from "./Meal";

export default function Meals({ mealsData }) {
    const [count, setCount] = useState([]);
    const data = use(mealsData);
    const categories = data.categories;
    //console.log(categories);
    const handleCount = (category, showMenu) => {
        console.log("you clicked", showMenu);
        if (!showMenu) {
            // const newCount = [...count, category];
            setCount((prev) => [...prev, category]);
        } else {
            setCount((prev) =>
                prev.filter((item) => item.idCategory !== category.idCategory)
            );
        }
    };
    return (
        <div>
            <h3 className="text-center font-bold text-2xl my-5">
                Total Meals: {categories.length}
            </h3>
            <h3 className="text-center font-bold text-2xl my-5">
                Total Menu You Have Seen: {count.length}
            </h3>

            <div className="grid grid-cols-3 gap-4">
                {categories.map((category, index) => (
                    <Meal
                        key={index}
                        category={category}
                        handleCount={handleCount}
                    ></Meal>
                ))}
            </div>
        </div>
    );
}
