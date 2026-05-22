/** @format */

import { useEffect, useState } from "react";

import API from "../services/api";

const Incidents = () => {
	const [incidents, setIncidents] = useState([]);

	const [formData, setFormData] = useState({
		title: "",
		description: "",
		location: "",
		severity: "Low",
		category: "",
		latitude: "",
		longitude: "",
	});

	const fetchIncidents = async () => {
		try {
			const res = await API.get("/incidents");

			setIncidents(res.data);
		} catch (error) {
			console.error("Failed to fetch incidents:", error);
		}
	};

	useEffect(() => {
		const loadIncidents = async () => {
			await fetchIncidents();
		};

		loadIncidents();
	}, []);

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			await API.post("/incidents", formData);

			fetchIncidents();

			setFormData({
				title: "",
				description: "",
				location: "",
				severity: "Low",
				category: "",
				latitude: "",
				longitude: "",
			});
		} catch (error) {
			console.error("Failed to create incident:", error);
		}
	};

	return (
		<div className="min-h-screen bg-[#020617] text-white p-8">
			<h1 className="text-5xl font-black">Incident Reports</h1>

			{/* FORM */}

			<form
				onSubmit={handleSubmit}
				className="bg-[#0F172A] border border-white/10 rounded-3xl p-8 mt-8 space-y-5"
			>
				<input
					type="text"
					name="title"
					placeholder="Incident Title"
					value={formData.title}
					onChange={handleChange}
					className="w-full bg-[#020617] border border-white/10 rounded-xl p-4"
				/>

				<textarea
					name="description"
					placeholder="Description"
					value={formData.description}
					onChange={handleChange}
					className="w-full bg-[#020617] border border-white/10 rounded-xl p-4 h-32"
				/>

				<input
					type="text"
					name="location"
					placeholder="Location"
					value={formData.location}
					onChange={handleChange}
					className="w-full bg-[#020617] border border-white/10 rounded-xl p-4"
				/>

				<input
					type="text"
					name="category"
					placeholder="Category"
					value={formData.category}
					onChange={handleChange}
					className="w-full bg-[#020617] border border-white/10 rounded-xl p-4"
				/>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<input
						type="number"
						step="any"
						name="latitude"
						placeholder="Latitude"
						value={formData.latitude}
						onChange={handleChange}
						className="w-full bg-[#020617] border border-white/10 rounded-xl p-4"
					/>

					<input
						type="number"
						step="any"
						name="longitude"
						placeholder="Longitude"
						value={formData.longitude}
						onChange={handleChange}
						className="w-full bg-[#020617] border border-white/10 rounded-xl p-4"
					/>
				</div>

				<select
					name="severity"
					value={formData.severity}
					onChange={handleChange}
					className="w-full bg-[#020617] border border-white/10 rounded-xl p-4"
				>
					<option>Low</option>
					<option>Medium</option>
					<option>High</option>
				</select>

				<button className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-2xl font-bold">
					Submit Report
				</button>
			</form>

			{/* INCIDENT LIST */}

			<div className="mt-10 space-y-5">
				{incidents.map((incident) => (
					<div
						key={incident._id}
						className="bg-[#0F172A] border border-white/10 rounded-3xl p-6"
					>
						<div className="flex justify-between">
							<div>
								<h2 className="text-2xl font-bold">{incident.title}</h2>

								<p className="text-gray-400 mt-3">{incident.description}</p>

								<p className="mt-4">📍 {incident.location}</p>
								{incident.latitude && incident.longitude && (
									<p className="mt-2 text-sm text-gray-400">
										Coordinates: {incident.latitude}, {incident.longitude}
									</p>
								)}
								<p className="mt-2 text-purple-400">{incident.category}</p>
							</div>

							<div>
								<span className="bg-red-500/20 text-red-400 px-4 py-2 rounded-xl">
									{incident.severity}
								</span>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Incidents;
