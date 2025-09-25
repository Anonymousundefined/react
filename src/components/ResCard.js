import {CDN_URL}  from "../utils/constants";
const ResCard=({resdata}) =>{
  
    const { name, cuisines, avgRating } = resdata?.info;
 return(
  <div className="res-card">
    <img 
    alt="res-logo" 
    className="res-logo"

    src={CDN_URL+resdata.info.cloudinaryImageId}
      />
    <h1 className="name-res">{name} </h1>
    <h5 className="cuisine">{cuisines.join(",")}</h5>
    <h5 className="starred-text"> {avgRating}</h5>
    <h5 className="delivery-time">{resdata.info.sla.deliveryTime+" "+"minutes"}</h5>
  </div>);
}
export default ResCard;