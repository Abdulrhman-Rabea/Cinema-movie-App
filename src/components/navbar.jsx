import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

function Navbar() {
	const favoriteCount = useSelector((state) => state.favorites.items.length);
	const [searchTerm, setSearchTerm] = useState("");
	const [, setSearchParams] = useSearchParams();

	const handleSubmit = (e) => {
		e.preventDefault();
		if (searchTerm.trim() !== "") {
			setSearchParams({ query: searchTerm, page: 1 });
			setSearchTerm("");
		}
	};

	return (
		<nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
			<div className="container">
				<Link className="navbar-brand fw-bold text-uppercase" to="/">
					Cinema
				</Link>
				<div className="collapse navbar-collapse" id="navbarSupportedContent">
					<ul className="navbar-nav ms-auto mb-2 mb-lg-0">
						<li className="nav-item">
							<Link to="/" className="nav-link active">
								Home
							</Link>
						</li>
						<li className="nav-item">
							<Link to="/login" className="nav-link">
								login
							</Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/register">
								signup
							</Link>
						</li>
						<li className="nav-item">
							<Link className="nav-link" to="/favorites">
								favorites {favoriteCount}
							</Link>
						</li>
					</ul>

					{/*  Search */}
					<form className="d-flex ms-lg-3" onSubmit={handleSubmit}>
						<input
							className="form-control me-2"
							type="search"
							placeholder="Search movies..."
							aria-label="Search"
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
						<button className="btn btn-outline-light" type="submit">
							Search
						</button>
					</form>
				</div>
			</div>
		</nav>
	);
}

export default Navbar;
