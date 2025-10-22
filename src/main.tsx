import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import { store } from "./store";
import { Provider } from "react-redux";
import Input from "./pages/Input.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Provider store={store}>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Input />} />
				</Routes>
			</BrowserRouter>
		</Provider>
	</StrictMode>
);
