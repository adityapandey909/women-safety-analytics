/** @format */

import axios from "axios";

import { useEffect, useState } from "react";

const Alerts = () => {
	const [alerts, setAlerts] = useState([]);

	const fetchAlerts = async () => {
		try {
			const { data } = await axios.get("http://localhost:5001/api/alerts");

			setAlerts(data);
		} catch (error) {
			console.log(error);
		}
	};

	useEffect(() => {
		const loadAlerts = async () => {
			await fetchAlerts();
		};

		loadAlerts();
	}, []);

	const handleSOS = async () => {
		try {
			await axios.post("http://localhost:5001/api/alerts", {
				message: "Emergency SOS Triggered",

				location: "User Current Location",

				severity: "HIGH",

				status: "ACTIVE",
			});

			fetchAlerts();

			alert("SOS Alert Sent Successfully");
		} catch (error) {
			console.log(error);

			alert("Failed to send SOS");
		}
	};

	const deleteAlert = async (id) => {
		try {
			await axios.delete(
				`http://localhost:5001/api/alerts/${id}`,
			);

			fetchAlerts();

			alert("Alert Removed Successfully");
		} catch (error) {
			console.log(error);

			alert("Failed to remove alert");
		}
	};

	return (
		<div className="min-h-screen bg-[#020617] text-white p-8">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-5xl font-black text-red-400">
						Emergency Alerts
					</h1>

					<p className="text-gray-400 mt-3">
						Real-time SOS emergency monitoring system
					</p>
				</div>

				<div className="bg-red-500/10 border border-red-500/20 px-6 py-4 rounded-2xl">
					<p className="text-sm text-gray-400">ACTIVE ALERTS</p>

					<h2 className="text-3xl font-black text-red-400">
						{alerts.length}
					</h2>
				</div>
			</div>

			<button
				onClick={handleSOS}
				className="mt-8 bg-red-500 hover:bg-red-600 transition px-8 py-4 rounded-2xl font-bold shadow-lg"
			>
				🚨 Trigger SOS
			</button>

			<div className="mt-10 space-y-6">
				{alerts.map((alert) => (
					<div
						key={alert._id}
						className="bg-red-500/10 border border-red-500/20 rounded-3xl p-6 hover:bg-red-500/20 transition"
					>
						<div className="flex justify-between items-start">
							<div>
								<h2 className="text-2xl font-bold">
									{alert.message}
								</h2>

								<p className="text-gray-400 mt-2">
									📍 {alert.location}
								</p>
							</div>

							<span
								className={`font-bold px-4 py-2 rounded-xl ${
									alert.status === "RESOLVED"
										? "text-emerald-400 bg-emerald-500/10"
										: alert.status === "PENDING"
										? "text-yellow-400 bg-yellow-500/10"
										: "text-red-400 bg-red-500/10"
								}`}
							>
								{alert.status || "ACTIVE"}
							</span>
						</div>

						<div className="mt-5 flex items-center justify-between">
							<p className="text-sm text-gray-500">
								{new Date(alert.createdAt).toLocaleString()}
							</p>

							<div className="flex items-center gap-3">

								<button
									onClick={() =>
										window.alert(
											`🚨 ALERT DETAILS

Message: ${alert.message}

📍 Location:
${alert.location}

⚠️ Severity:
${alert.severity}

📡 Status:
${alert.status || "ACTIVE"}

🛑 Alert State:
${alert.status || "ACTIVE"}

🕒 Time:
${new Date(alert.createdAt).toLocaleString()}`,
										)
									}
									className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl transition text-sm"
								>
									View Details
								</button>

								<button
									onClick={() => deleteAlert(alert._id)}
									className="bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2 rounded-xl transition text-sm"
								>
									Remove
								</button>

							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Alerts;