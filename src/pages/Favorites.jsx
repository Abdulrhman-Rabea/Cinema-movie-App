import { useDispatch, useSelector } from "react-redux";
import { removeFavorite } from "../redux/favoriteActions";

function Favorites() {
	const dispatch = useDispatch();
	const favorites = useSelector((state) => state.favorites.items);

	return (
		<div className="p-3">
			<h2>My Favorites </h2>
			{favorites.length === 0 ? (
				<p>No favorite movies yet.</p>
			) : (
				<>
					<div className="d-flex flex-wrap gap-3">
						{favorites.map((movie) => (
							<div key={movie.id} className="card" style={{ width: "18rem" }}>
								<img
									src={movie.image}
									className="card-img-top"
									alt={movie.title}
								/>
								<div className="card-body">
									<h5 className="card-title">{movie.title}</h5>
									<p> {movie.rating}</p>
									<button
										className="btn btn-outline-danger"
										onClick={() => dispatch(removeFavorite(movie.id))}
									>
										Remove
									</button>
								</div>
							</div>
						))}
					</div>
				</>
			)}
		</div>
	);
}

export default Favorites;
