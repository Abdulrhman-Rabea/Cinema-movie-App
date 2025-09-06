import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./notfound.module.css";

function NotFound() {
	const bubbles = Array.from({ length: 5 });
	const navigate = useNavigate();

	return (
		<div>
			{bubbles.map((_, index) => (
				<div key={index} className={styles.bubble}></div>
			))}

			<div className={styles.main}>
				<h1>404</h1>
				<p>
					It looks like you're lost...
					<br />
					That's a trouble?
				</p>
				<button type="button" onClick={() => navigate("/")}>
					Go back
				</button>
			</div>
		</div>
	);
}

export default NotFound;
