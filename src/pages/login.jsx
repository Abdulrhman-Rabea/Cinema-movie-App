import { useState, useEffect } from "react";

function Login() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errors, setErrors] = useState({});
	const [isValid, setIsValid] = useState(false);
	const [showPassword, setShowPassword] = useState(false);

	const EmailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

	const validateForm = () => {
		const newErrors = {};
		if (!EmailReg.test(email)) {
			newErrors.email = "Email not valid";
		}
		if (password.length < 8) {
			newErrors.password = "Password must be at least 8 characters";
		}
		return newErrors;
	};

	useEffect(() => {
		const validationErrors = validateForm();
		setErrors(validationErrors);
		setIsValid(Object.keys(validationErrors).length === 0);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [email, password]);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (isValid) {
			console.log("Login successfully ");
			setEmail("");
			setPassword("");
		}
	};

	return (
		<div className="container mt-4">
			<h2>Login Form</h2>
			<form onSubmit={handleSubmit}>
				<div className="mb-3">
					<label>Email address</label>
					<input
						className="form-control"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					{errors.email && <div className="text-danger">{errors.email}</div>}
				</div>

				<div className="mb-3">
					<label>Password</label>
					<input
						type={showPassword ? "text" : "password"}
						className="form-control"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
					{errors.password && (
						<div className="text-danger">{errors.password}</div>
					)}

					<div className="form-check mt-2">
						<input
							type="checkbox"
							className="form-check-input"
							id="showPasswordCheck"
							checked={showPassword}
							onChange={(e) => setShowPassword(e.target.checked)}
						/>
						<label className="form-check-label" htmlFor="showPasswordCheck">
							Show Password
						</label>
					</div>
				</div>

				<button type="submit" className="btn btn-primary" disabled={!isValid}>
					Submit
				</button>
			</form>
		</div>
	);
}

export default Login;
