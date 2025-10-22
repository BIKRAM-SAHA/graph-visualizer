import dagre from "@dagrejs/dagre";

type ValidResponse<T> = { error: null; data: T };
type InvalidResponse = { error: string; data: null };
type Response<T> = ValidResponse<T> | InvalidResponse;

type data = {
	headerArr: string[];
	adjMatrix: string[][];
};

export const toAdjMat: (text: string) => Response<data> = (text) => {
	let rows = text.split("\n");
	const headerArr = rows.splice(0, 1)[0].split(",");
	const noOfNodes = rows.length;
	const adjMatrix: string[][] = Array(noOfNodes)
		.fill("0")
		.map((_) => Array(noOfNodes));
	let isValid;
	rows.forEach((row, rowIndex) => {
		const cols = row.split(",");
		isValid = cols.length === noOfNodes;
		cols.forEach((col, index) => {
			if (index > 0 && col !== "0" && col !== "1") isValid = false;
		});
		adjMatrix[rowIndex] = cols;
	});
	if (!isValid) {
		return { error: "Invalid input", data: null };
	}
	return { error: null, data: { headerArr, adjMatrix } };
};

export const renderReadyAdjMatLayout = (
	headerArr: string[] | null,
	adjMatrix: string[][] | null
) => {
	if (headerArr === null || adjMatrix === null)
		return { nodes: [], edges: [] };
	var g = new dagre.graphlib.Graph();
	// Set an object for the graph label
	g.setGraph({});

	// Default to assigning a new object as a label for each new edge.
	g.setDefaultEdgeLabel(function () {
		return {};
	});

	// Add nodes to the graph. The first argument is the node id. The second is
	// metadata about the node. In this case we're going to add labels to each of
	// our nodes.
	headerArr.forEach((item) => {
		g.setNode(item, {
			label: item,
			width: item.length + 160,
			height: 50,
		});
	});

	// Add edges to the graph.
	adjMatrix.forEach((row, rowIndex) => {
		row.forEach((col, colIndex) => {
			if (col === "1") {
				g.setEdge(headerArr[rowIndex], headerArr[colIndex]);
			}
		});
	});

	//dagre performs the layouting
	dagre.layout(g);

	return {
		nodes: g.nodes().map(function (v) {
			return {
				id: v,
				position: {
					x: g.node(v).x,
					y: g.node(v).y,
				},
				data: {
					label: v,
				},
			};
		}),
		edges: g.edges().map(function (e) {
			return {
				id: `e${e.v}-${e.w}`,
				source: e.v,
				target: e.w,
			};
		}),
	};
};
