function Pagination({ currentPage, totalPages, onPageChange }) {
	return (
		<nav>
			<ul className="pagination">
				<li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
					<button
						className="page-link"
						onClick={() => onPageChange(currentPage - 1)}
						disabled={currentPage === 1}
					>
						Previous
					</button>
				</li>

				<li className="page-item disabled">
					<span className="page-link">Page {currentPage}</span>
				</li>

				<li
					className={`page-item ${
						currentPage === totalPages ? "disabled" : ""
					}`}
				>
					<button
						className="page-link"
						onClick={() => onPageChange(currentPage + 1)}
						disabled={currentPage === totalPages}
					>
						Next
					</button>
				</li>
			</ul>
		</nav>
	);
}

export default Pagination;
