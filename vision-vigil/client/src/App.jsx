/** @format */

import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Incidents from "./pages/Incidents";
import SafetyMap from "./pages/SafetyMap";
import Alerts from "./pages/Alerts";
import Admin from "./pages/Admin";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
	return (
		<Routes>
			<Route path="/login" element={<Login />} />
			<Route path="/register" element={<Register />} />

			<Route
				path="/"
				element={
					<ProtectedRoute>
						<Dashboard />
					</ProtectedRoute>
				}
			/>

			<Route
				path="/incidents"
				element={
					<ProtectedRoute>
						<Incidents />
					</ProtectedRoute>
				}
			/>

			<Route
				path="/alerts"
				element={
					<ProtectedRoute>
						<Alerts />
					</ProtectedRoute>
				}
			/>

			<Route
				path="/safety-map"
				element={
					<ProtectedRoute>
						<SafetyMap />
					</ProtectedRoute>
				}
			/>

			<Route
				path="/admin"
				element={
					<ProtectedRoute>
						<Admin />
					</ProtectedRoute>
				}
			/>
		</Routes>
	);
}

export default App;
