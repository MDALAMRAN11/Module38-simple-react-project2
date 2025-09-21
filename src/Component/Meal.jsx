import { useState } from "react";

export default function Meal({ category, handleCount }) {
    const [showMenu, setShowMenu] = useState(false);
    const handleShowMenu = () => {
        if (showMenu) {
            setShowMenu(false);
        } else {
            setShowMenu(true);
        }
        handleCount(category, showMenu);
    };

    //console.log(category);
    return (
        <div
            className={`rounded-3xl ${
                showMenu ? "bg-amber-400" : "bg-amber-200"
            }`}
        >
            <div className="flex flex-col justify-between items-center ">
                <img src={category.strCategoryThumb} alt="" />
                <h3 className="text-xl font-bold">{category.strCategory}</h3>
            </div>
            <button
                onClick={handleShowMenu}
                className="bg-amber-800 hover:bg-amber-500 text-white text-xl font-bold rounded-xl flex justify-center items-center mx-auto my-2 p-2"
            >
                {showMenu ? "Hide Menu" : "Show Menu"}
            </button>
        </div>
    );
}
