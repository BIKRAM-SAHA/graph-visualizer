import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import { store } from "./store";
import { Provider } from "react-redux";
import Input from "./pages/Input.tsx";
import Visualize from "./pages/Visualize.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Provider store={store}>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Input />} />
					<Route path="/visualize" element={<Visualize />} />
				</Routes>
			</BrowserRouter>
		</Provider>
	</StrictMode>
);
