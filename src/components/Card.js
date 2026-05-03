const Card = (props) => {
    const {resData} = props;
    const imageUrl = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320,c_fill/" + resData?.info?.cloudinaryImageId;
    return (
    <div className="card">
        <img src={imageUrl} alt="food" />
        <h2 className="food-title">{resData?.info?.name}</h2>
        <h3 className="food-rating">{resData?.info?.avgRating} Stars</h3>
        <h3 className="food-rating">{resData?.info?.areaName}</h3>
    </div>
);
};

export default Card;