import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function MovieDetails() {
	const { id } = useParams();
	const [movie, setMovie] = useState();
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState();

	useEffect(() => {
		const fetchMovie = async () => {
			try {
				const res = await axios.get(
					`https://api.themoviedb.org/3/movie/${id}?api_key=29cf44b93ca83bf48d9356395476f7ad`
				);
				setMovie(res.data);
			} catch (err) {
				setError("Failed to load movie details", err);
			} finally {
				setLoading(false);
			}
		};
		fetchMovie();
	}, [id]);

	if (loading) return <p>Loading...</p>;
	if (error) return <p>{error}</p>;

	return (
		<div className="container p-4">
			<h2>{movie.title}</h2>
			<img
				src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
				alt={movie.title}
				style={{ maxWidth: "300px" }}
			/>
			<p>
				<strong>Release Date:</strong> {movie.release_date}
			</p>
			<p>
				<strong>Rating:</strong> {movie.vote_average} / 10
			</p>
			<p>
				<strong>Overview:</strong> {movie.overview}
			</p>
		</div>
	);
}

export default MovieDetails;
