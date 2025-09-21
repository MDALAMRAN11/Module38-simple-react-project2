import { Suspense } from "react";
import "./App.css";
import Meals from "./Component/Meals";
const fetchCategories = async () => {
    const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    return res.json();
};
function App() {
    const mealsData = fetchCategories();
    return (
        <main className="w-[70vw] mx-auto">
            <Suspense
                fallback={
                    <div className="text-center text-6xl my-14 text-amber-300">
                        Data Is Loading.....
                    </div>
                }
            >
                <Meals mealsData={mealsData}></Meals>
            </Suspense>
        </main>
    );
}

export default App;
