import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import { useState } from "react";

const Body = () => {
  //local state variable - super powerful vbariable
  const [listOfRestaurants, setListOfRestaurant] = useState(resList);

  let listOfResaurantsJS = [
    {
      info: {
        id: "176959",
        name: "KFC",
        cloudinaryImageId: "mrjill9ml5uhmo9ytfu8",
        costForTwo: "₹150 for two",
        cuisines: ["Chinese", "Chaat"],
        avgRating: 4.5,
        deliveryTime: 25,
      },
    },
    {
      info: {
        id: "176958",
        name: "Dominos",
        cloudinaryImageId: "mrjill9ml5uhmo9ytfu8",
        costForTwo: "₹150 for two",
        cuisines: ["Chinese", "Chaat"],
        avgRating: 3.6,
        deliveryTime: 25,
      },
    },
    {
      info: {
        id: "176960",
        name: "MCD",
        cloudinaryImageId: "mrjill9ml5uhmo9ytfu8",
        costForTwo: "₹150 for two",
        cuisines: ["Chinese", "Chaat"],
        avgRating: 4.2,
        deliveryTime: 25,
      },
    },
  ];
  return (
    <div className="body">
      <div className="filter">
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = listOfRestaurants.filter(
              (res) => res.info.avgRating > 4.3
            );
            setListOfRestaurant(filteredList);
            console.log(listOfRestaurants);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>

      <div className="res-container">
        {listOfRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
