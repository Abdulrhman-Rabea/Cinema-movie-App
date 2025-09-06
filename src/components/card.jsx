import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/favoriteActions";
import { Link } from "react-router-dom";

function Card({ id, title, image, overview, releaseDate, rating }) {
	const dispatch = useDispatch();
	const favorites = useSelector((state) => state.favorites.items);

	//check is movie exist in movie page?
	const isFavorite = favorites.some((movie) => movie.id === id);

	const toggleFavorite = () => {
		if (isFavorite) {
			dispatch(removeFavorite(id));
		} else {
			dispatch(
				addFavorite({ id, title, image, overview, releaseDate, rating })
			);
		}
	};

	return (
		<div className="card" style={{ width: "18rem" }}>
			<img src={image} className="card-img-top" alt={title} />
			<div className="card-body">
				<h5 className="card-title">{title}</h5>
				<p className="card-text">{overview.substring(0, 80)}...</p>
				<p>
					{rating} | {releaseDate}
				</p>

				<div className="d-flex justify-content-between">
					<button onClick={toggleFavorite} className="btn btn-outline-danger">
						{isFavorite ? " Remove" : " Add"}
					</button>

					<Link to={`/movie/${id}`} className="btn btn-primary">
						Show Details
					</Link>
				</div>
			</div>
		</div>
	);
}

export default Card;
