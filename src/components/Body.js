
import ResCard from "./ResCard"
import resobj from "../utils/mockdata";
import {useState,useEffect} from"react";

const Body=()=>{

    const[listOfRes,setListofRes]=useState([]);
    const [originalList,setOrg] = useState([]);

    useEffect(()=>{
        fetchData();
      },
        [])

    const fetchData=async()=>{
        const data=await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.8324151&lng=80.92915119999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json =await data.json();
        console.log(json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
        setListofRes(json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
        setOrg(json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
        
    }
    if(listOfRes.length===0)
        return <h1>Loading</h1>

 return(
  <div className="body">
    <div className="filter">
    
   
     <button
          className="all"
          onClick={() => {
            const allRestaurants = originalList.filter(
              (resobj) => resobj.info.avgRating > 0
            );
            setListofRes(allRestaurants);
          }}
        >
          All Restaurants
        </button>


    <button
        className="filter-btn"
        onClick={() => {
       const filteredList = listOfRes.filter((resobj) => resobj.info.avgRating > 4.4);
        console.log(resobj);
       setListofRes(filteredList);
        console.log(filteredList);
       }}
      >
       Top Rated Restaurants
    </button>

    
    </div>
    <div className="res-container">
   {listOfRes.map((item, index) => (
  <ResCard key={index} resdata={item} />
   ))}

    </div>
  </div>);
}
export default Body;