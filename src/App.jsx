import "./App.css";
import Navbar from "./components/navbar";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import NotFound from "./pages/notfound";
import MovieDetails from "./pages/movieDetail";
import Favorites from "./pages/Favorites";
import { Provider } from "react-redux";
import store from "./redux/favoriteStore";
import { TestComp } from "./components/testcomp";

function App() {
	return (
		<Provider store={store}>
			<BrowserRouter>
				<Navbar />
				<br />
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/login" element={<Login />} />
					<Route path="/register" element={<Register />} />
					<Route path="/movie/:id" element={<MovieDetails />} />
					<Route path="/favorites" element={<Favorites />} />{" "}
					<Route path="/test" element={<TestComp SetVAlue="Ali" />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</BrowserRouter>
		</Provider>
	);
}

export default App;
