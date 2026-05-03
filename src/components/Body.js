import userData from "../../data/userData";
import Card from "./Card";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

export const Body = () => {
  let [restaurants, setRestaurants] = useState([]); // rerenders the component when the state changes
  //useState returns an array with two elements, first is the state variable and second is the function to update the state variable
  //arr[0] gives the state variable and arr[1] gives the function to update the state variable
  //basically we are using array destructuring
  let[searchedRestaurants, setSearchedRestaurants] = useState([]);
  let[searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []); // useEffect is a hook that runs after the component is rendered, it takes two arguments, first is a function and second is an array of dependencies, if the array is empty then the function will run only once after the component is rendered

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.579343&lng=73.9089168&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const json = await data.json();
    const restaurantData = json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
    setRestaurants(restaurantData);
    setSearchedRestaurants(restaurantData);
  };

  // Conditional Rendering
  if (searchedRestaurants.length === 0 && searchText.length === 0) {
    return (
      <div className="shimmer-container">
        <Shimmer />
        <Shimmer />
        <Shimmer />
        <Shimmer />
      </div>
    );
  }
  else if (searchedRestaurants.length === 0 && searchText.length > 0) {
    return (
      <div className="no-results">
        <h1>No Restaurants Found</h1>
      </div>
    );
  }
  return (
    <div className="body">
      <button
        className="button-yellow"
        onClick={() => {
          const sortedRestaurants = restaurants.filter(
            (res) => res?.info?.avgRating > 4.2,
          );
          setSearchedRestaurants(sortedRestaurants);
        }}
      >
        Sort Restaurants
      </button>
      <div className="search-box">
        <input id="search" type="text" placeholder="Search..." 
        value={searchText}
        onChange={(e) => {
          setSearchText(e.target.value);
        }}
        />
        <button
        onClick={() => {
          const searchedRestaurants = restaurants.filter((res) => {
            return res?.info?.name?.toLowerCase().includes(searchText.toLowerCase());
          });
          setSearchedRestaurants(searchedRestaurants);
        }}
        >Search</button>
      </div>
      <div className="card-list">
        {searchedRestaurants.map((restaurant) => (
          <Card key={restaurant?.info?.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
