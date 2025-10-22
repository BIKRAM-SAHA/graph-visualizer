import { useState } from "react";
import { useAppDispatch } from "../store/hooks";
import { change } from "../store/graphDSSlice";
import { toAdjMat } from "../utils/adjMat";
import { useNavigate } from "react-router";

const EG = `eg: 
h,j,k
0,1,1
1,0,1
0,0,1`;

function Input() {
	const [error, setError] = useState<string | null>(null);
	const [text, setText] = useState("");
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const handleSubmit = () => {
		const { error, data } = toAdjMat(text);
		console.log(error);
		if (error !== null) {
			setError(error);
		} else {
			setError(null);
			dispatch(change(data));
			navigate("/visualize");
		}
	};
	return (
		<div className="flex flex-col min-h-screen justify-center gap-4 items-center">
			<h4>Paste the Adjacency Matrix (comma separated)</h4>
			<div className="flex flex-col gap-4 w-full items-center">
				<textarea
					className={`textarea w-2/3 ${error && "textarea-error"}`}
					rows={20}
					value={text}
					onChange={(e) => setText(e.target.value)}
					placeholder={EG}
				/>
				<p className="text-error">{error}</p>
				<button className="btn btn-primary" onClick={handleSubmit}>
					Visualize
				</button>
			</div>
		</div>
	);
}

export default Input;
