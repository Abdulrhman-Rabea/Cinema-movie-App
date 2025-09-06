import { useState } from "react";

export function TestComp() {
	const [value, SetVAlue] = useState("");
	const editVal = () => {
		SetVAlue((value) => (value == "Abdulrhman" ? "Rasha" : "Abdulrhman"));
	};
	return (
		<>
			<h1 onClick={editVal}> value:{value}</h1>
		</>
	);
}
