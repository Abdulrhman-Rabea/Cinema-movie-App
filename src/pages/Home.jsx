import { useEffect, useState } from "react";
import Card from "../components/card";
import axios from "axios";
import Pagination from "../components/pagination";
import { useSearchParams } from "react-router-dom";

function Home() {
	const [movies, setMovies] = useState([]);
	const [totalPages, setTotalPages] = useState(0);

	// fetch query and page from url
	const [searchParams, setSearchParams] = useSearchParams();
	const query = searchParams.get("query");
	const page = parseInt(searchParams.get("page")) || 1;

	useEffect(() => {
		const fetchMovies = async () => {
			try {
				let url = "";

				if (query) {
					url = `https://api.themoviedb.org/3/search/movie?api_key=29cf44b93ca83bf48d9356395476f7ad&query=${query}&page=${page}`;
				} else {
					url = `https://api.themoviedb.org/3/movie/popular?api_key=29cf44b93ca83bf48d9356395476f7ad&page=${page}`;
				}

				const res = await axios.get(url);
				setMovies(res.data.results);
				setTotalPages(res.data.total_pages);
			} catch (error) {
				console.log("access denied " + error);
			}
		};

		fetchMovies();
	}, [query, page]);

	const handlePageChange = (newPage) => {
		// make page changed in url
		if (query) {
			setSearchParams({ query, page: newPage });
		} else {
			setSearchParams({ page: newPage });
		}
	};

	return (
		<div className="p-3">
			<div className="d-flex flex-wrap gap-3">
				{movies.length === 0 ? (
					<p>No movies found.</p>
				) : (
					movies.map((movie) => (
						<Card
							key={movie.id}
							id={movie.id}
							title={movie.title}
							image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
							overview={movie.overview}
							releaseDate={movie.release_date}
							rating={movie.vote_average}
						/>
					))
				)}
			</div>

			{/*  Pagination */}
			{totalPages > 1 && (
				<div className="mt-4 d-flex justify-content-center">
					<Pagination
						currentPage={page}
						totalPages={totalPages}
						onPageChange={handlePageChange}
					/>
				</div>
			)}
		</div>
	);
}

export default Home;
