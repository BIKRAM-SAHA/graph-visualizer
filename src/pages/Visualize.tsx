import { useCallback, useState } from "react";
import { selectGraphDS } from "../store/graphDSSlice";
import { useAppSelector } from "../store/hooks";
import { renderReadyAdjMatLayout } from "../utils/adjMat";
import {
	ReactFlow,
	applyNodeChanges,
	applyEdgeChanges,
	addEdge,
	type Node,
	type Edge,
	type FitViewOptions,
	type OnConnect,
	type OnNodesChange,
	type OnEdgesChange,
	type OnNodeDrag,
	type DefaultEdgeOptions,
	MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

type Props = {};

const fitViewOptions: FitViewOptions = {
	padding: 0.2,
};

const defaultEdgeOptions: DefaultEdgeOptions = {
	animated: true,
};

const onNodeDrag: OnNodeDrag = (_, node) => {
	console.log("drag event", node.data);
};

function Visualize({}: Props) {
	const { headerArr, adjMatrix } = useAppSelector(selectGraphDS);
	const data = renderReadyAdjMatLayout(headerArr, adjMatrix);

	const [nodes, setNodes] = useState<Node[]>(data.nodes);
	const [edges, setEdges] = useState<Edge[]>(
		data.edges.map((e) => ({
			...e,
			markerEnd: {
				type: MarkerType.ArrowClosed,
				width: 20,
				height: 20,
				color: "#FF0072",
			},
		}))
	);

	const onNodesChange: OnNodesChange = useCallback(
		(changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
		[setNodes]
	);
	const onEdgesChange: OnEdgesChange = useCallback(
		(changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
		[setEdges]
	);
	const onConnect: OnConnect = useCallback(
		(connection) => setEdges((eds) => addEdge(connection, eds)),
		[setEdges]
	);

	return (
		<div style={{ width: "100vw", height: "100vh" }}>
			<ReactFlow
				nodes={nodes}
				edges={edges}
				onNodesChange={onNodesChange}
				onEdgesChange={onEdgesChange}
				onConnect={onConnect}
				onNodeDrag={onNodeDrag}
				fitView
				fitViewOptions={fitViewOptions}
				defaultEdgeOptions={defaultEdgeOptions}
			/>
		</div>
	);
}

export default Visualize;
