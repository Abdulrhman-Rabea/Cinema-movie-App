import { useState } from "react";

function Register() {
	const [form, setForm] = useState({
		email: "",
		name: "",
		username: "",
		password: "",
		confirmPassword: "",
	});

	const [errors, setErrors] = useState({});
	const [showPassword, setShowPassword] = useState(false);

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	const usernameRegex = /^\S+$/;
	const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@%$#*]).{8,}$/;

	const validateField = (name, value) => {
		let error = "";

		if (name === "email") {
			if (!value) {
				error = "Email is required";
			} else if (!emailRegex.test(value)) {
				error = "Invalid email format";
			}
		} else if (name === "name") {
			if (!value) {
				error = "Name is required";
			}
		} else if (name === "username") {
			if (!value) {
				error = "Username is required";
			} else if (!usernameRegex.test(value)) {
				error = "Username must not contain spaces";
			}
		} else if (name === "password") {
			if (!value) {
				error = "Password is required";
			} else if (!passwordRegex.test(value)) {
				error =
					"Password must be ≥8 chars, contain uppercase, lowercase, number, and special (@%$#*)";
			}
		} else if (name === "confirmPassword") {
			if (!value) {
				error = "Confirm Password is required";
			} else if (value !== form.password) {
				error = "Passwords do not match";
			}
		}

		return error;
	};

	const handleChange = (e) => {
		const { name, value } = e.target;

		setForm({ ...form, [name]: value });

		const fieldError = validateField(name, value);
		setErrors({ ...errors, [name]: fieldError });
	};
	const handleSubmit = (e) => {
		e.preventDefault();

		const newErrors = {};
		Object.keys(form).forEach((field) => {
			newErrors[field] = validateField(field, form[field]);
		});
		setErrors(newErrors);

		const hasErrors = Object.values(newErrors).some((err) => err);
		if (!hasErrors) {
			console.log("Registered successfully ");
		}
	};

	return (
		<div className="container mt-5">
			<h2 className="mb-4">Register</h2>
			<form onSubmit={handleSubmit}>
				<div className="mb-3">
					<label className="form-label">Email address</label>
					<input
						name="email"
						className="form-control"
						value={form.email}
						onChange={handleChange}
					/>
					{errors.email && <div className="text-danger">{errors.email}</div>}
				</div>
				<div className="mb-3">
					<label className="form-label">Name</label>
					<input
						name="name"
						className="form-control"
						value={form.name}
						onChange={handleChange}
					/>
					{errors.name && <div className="text-danger">{errors.name}</div>}
				</div>

				<div className="mb-3">
					<label className="form-label">Username</label>
					<input
						name="username"
						className="form-control"
						value={form.username}
						onChange={handleChange}
					/>
					{errors.username && (
						<div className="text-danger">{errors.username}</div>
					)}
				</div>

				<div className="mb-3">
					<label className="form-label">Password</label>
					<input
						name="password"
						type={showPassword ? "text" : "password"}
						className="form-control"
						value={form.password}
						onChange={handleChange}
					/>
					{errors.password && (
						<div className="text-danger">{errors.password}</div>
					)}
				</div>

				<div className="mb-3">
					<label className="form-label">Confirm Password</label>
					<input
						name="confirmPassword"
						type={showPassword ? "text" : "password"}
						className="form-control"
						value={form.confirmPassword}
						onChange={handleChange}
					/>
					{errors.confirmPassword && (
						<div className="text-danger">{errors.confirmPassword}</div>
					)}
				</div>

				<div className="form-check mb-3">
					<input
						type="checkbox"
						className="form-check-input"
						id="showPassword"
						onChange={(e) => setShowPassword(e.target.checked)}
					/>
					<label className="form-check-label" htmlFor="showPassword">
						Show Password
					</label>
				</div>

				<button type="submit" className="btn btn-primary">
					Register
				</button>
			</form>
		</div>
	);
}

export default Register;
