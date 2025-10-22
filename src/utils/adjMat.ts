type ValidResponse<T> = { error: null; data: T };
type InvalidResponse = { error: string; data: null };
type Response<T> = ValidResponse<T> | InvalidResponse;

export const toAdjMat: (text: string) => Response<number[][]> = (text) => {
	const rows = text.split("\n");
	const noOfNodes = rows.length;
	const adjMatrix = Array(noOfNodes)
		.fill(0)
		.map((_) => Array(noOfNodes));

	let isValid;
	rows.forEach((row, rowIndex) => {
		const cols = row.split(",");
		isValid = cols.length === noOfNodes;
		cols.forEach((col) => {
			if (col !== "0" && col !== "1") isValid = false;
		});
		adjMatrix[rowIndex] = cols;
	});
	if (!isValid) {
		return { error: "Invalid input", data: null };
	}
	return { error: null, data: adjMatrix };
};
