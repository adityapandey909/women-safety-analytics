/** @format */

import {
	FaBell,
	FaExclamationTriangle,
	FaMapMarkedAlt,
	FaShieldAlt,
	FaUsers,
	FaChartLine,
	FaMapMarkerAlt,
	FaBroadcastTower,
	FaUserShield,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const Dashboard = () => {
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-950 via-[#071028] to-black text-white flex flex-col lg:flex-row">
			{/* SIDEBAR */}

			<div className="w-full lg:w-72 bg-[#0F172A]/90 backdrop-blur-xl border-r border-white/10 p-6 lg:min-h-screen">
				<div className="flex items-center gap-4">
					<div className="bg-purple-500/20 p-4 rounded-2xl text-purple-400">
						<FaShieldAlt size={28} />
					</div>

					<div>
						<h1 className="text-2xl font-extrabold text-purple-400 leading-tight">
							Vision Vigil
						</h1>

						<p className="text-gray-400 text-sm mt-1">Women Safety Analytics</p>
					</div>
				</div>

				<div className="mt-12 space-y-3">
					<NavLink
						to="/"
						className={({ isActive }) =>
							`flex items-center gap-4 p-4 rounded-2xl transition ${
								isActive
									? "bg-purple-500/20 border border-purple-500/20 text-purple-300"
									: "hover:bg-white/5"
							}`
						}
					>
						<FaChartLine />
						Dashboard
					</NavLink>

					<NavLink
						to="/safety-map"
						className={({ isActive }) =>
							`flex items-center gap-4 p-4 rounded-2xl transition ${
								isActive
									? "bg-purple-500/20 border border-purple-500/20 text-purple-300"
									: "hover:bg-white/5"
							}`
						}
					>
						<FaMapMarkerAlt />
						Safety Map
					</NavLink>

					<NavLink
						to="/incidents"
						className={({ isActive }) =>
							`flex items-center gap-4 p-4 rounded-2xl transition ${
								isActive
									? "bg-purple-500/20 border border-purple-500/20 text-purple-300"
									: "hover:bg-white/5"
							}`
						}
					>
						<FaExclamationTriangle />
						Incident Reports
					</NavLink>

					<NavLink
						to="/alerts"
						className={({ isActive }) =>
							`flex items-center gap-4 p-4 rounded-2xl transition ${
								isActive
									? "bg-purple-500/20 border border-purple-500/20 text-purple-300"
									: "hover:bg-white/5"
							}`
						}
					>
						<FaBroadcastTower />
						SOS Alerts
					</NavLink>

					<NavLink
						to="/admin"
						className={({ isActive }) =>
							`flex items-center gap-4 p-4 rounded-2xl transition ${
								isActive
									? "bg-purple-500/20 border border-purple-500/20 text-purple-300"
									: "hover:bg-white/5"
							}`
						}
					>
						<FaUserShield />
						Admin
					</NavLink>
				</div>
			</div>

			{/* MAIN */}

			<div className="flex-1 p-4 md:p-8 overflow-y-auto">
				<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
					<p className="text-gray-400 text-lg">
						Real-time women safety analytics monitoring.
					</p>
					<div className="bg-emerald-500/10 border border-emerald-500/20 px-6 py-4 rounded-2xl flex items-center gap-4 w-fit">
						<div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
						<div>
							<p className="text-sm text-gray-400">
								SYSTEM STATUS
							</p>
							<h3 className="font-bold text-emerald-400">
								ACTIVE MONITORING
							</h3>
						</div>
					</div>
				</div>
				{/* HERO */}

				<div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-pink-900/30 border border-white/10 p-6 md:p-10 backdrop-blur-xl shadow-2xl">
					<div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full" />

					<div className="relative z-10">
						<h1 className="text-6xl font-black leading-tight">
							Women Safety
							<br />
							<span className="text-purple-400">Monitoring System</span>
						</h1>

						<p className="text-gray-300 mt-6 text-lg max-w-2xl">
							AI-powered analytics platform for monitoring unsafe zones,
							emergency alerts, incident tracking and realtime safety insights.
						</p>

						<div className="flex gap-4 mt-8">
							<NavLink
								to="/alerts"
								className="bg-red-500 hover:bg-red-600 transition px-8 py-4 rounded-2xl font-bold shadow-lg inline-block"
							>
								Emergency SOS
							</NavLink>

							<NavLink
								to="/safety-map"
								className="border border-white/10 hover:bg-white/5 transition px-8 py-4 rounded-2xl inline-block"
							>
								Open Safety Map
							</NavLink>
						</div>
					</div>
				</div>

				{/* STATS */}

				<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
					<div className="bg-[#0F172A] border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition">
						<div className="flex justify-between">
							<div>
								<p className="text-gray-400">Total Incidents</p>

								<h1 className="text-5xl font-bold mt-4">1,248</h1>

								<p className="text-red-400 mt-4">+18% this week</p>
							</div>

							<div className="bg-red-500/20 h-fit p-4 rounded-2xl text-red-400">
								<FaExclamationTriangle size={24} />
							</div>
						</div>
					</div>

					<div className="bg-[#0F172A] border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition">
						<div className="flex justify-between">
							<div>
								<p className="text-gray-400">High Risk Zones</p>

								<h1 className="text-5xl font-bold mt-4">32</h1>

								<p className="text-yellow-400 mt-4">Active areas</p>
							</div>

							<div className="bg-yellow-500/20 h-fit p-4 rounded-2xl text-yellow-400">
								<FaMapMarkedAlt size={24} />
							</div>
						</div>
					</div>

					<div className="bg-[#0F172A] border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition">
						<div className="flex justify-between">
							<div>
								<p className="text-gray-400">Active Users</p>

								<h1 className="text-5xl font-bold mt-4">8,492</h1>

								<p className="text-green-400 mt-4">+12% growth</p>
							</div>

							<div className="bg-green-500/20 h-fit p-4 rounded-2xl text-green-400">
								<FaUsers size={24} />
							</div>
						</div>
					</div>

					<div className="bg-[#0F172A] border border-white/10 rounded-3xl p-6 hover:scale-[1.02] transition">
						<div className="flex justify-between">
							<div>
								<p className="text-gray-400">SOS Responses</p>

								<h1 className="text-5xl font-bold mt-4">842</h1>

								<p className="text-blue-400 mt-4">98% resolved</p>
							</div>

							<div className="bg-blue-500/20 h-fit p-4 rounded-2xl text-blue-400">
								<FaShieldAlt size={24} />
							</div>
						</div>
					</div>
				</div>

				{/* CONTENT GRID */}

				<div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
					{/* MAP */}

					<div className="col-span-2 bg-[#0F172A] border border-white/10 rounded-3xl p-8">
						<div className="flex justify-between items-center">
							<div>
								<h2 className="text-3xl font-bold">Live Safety Heatmap</h2>

								<p className="text-gray-400 mt-2">
									Dangerous zones detected from recent reports
								</p>
							</div>

							<NavLink
								to="/safety-map"
								className="border border-purple-500/30 text-purple-400 px-5 py-3 rounded-xl hover:bg-purple-500/10 hover:border-purple-400 transition"
							>
								Open Map
							</NavLink>
						</div>

						<div className="mt-8 h-[420px] rounded-3xl overflow-hidden relative bg-gradient-to-br from-purple-900/20 to-red-900/20 border border-white/5">
							<div className="absolute top-20 left-32 w-8 h-8 bg-red-500 rounded-full animate-ping" />
							<div className="absolute top-40 left-80 w-8 h-8 bg-yellow-500 rounded-full animate-ping" />
							<div className="absolute bottom-24 right-40 w-8 h-8 bg-red-500 rounded-full animate-ping" />

							<div className="w-full h-full flex items-center justify-center">
								<h1 className="text-4xl text-gray-500">
									Interactive Safety Map
								</h1>
							</div>
						</div>
					</div>

					{/* ALERTS */}

					<div className="bg-[#0F172A] border border-white/10 rounded-3xl p-8">
						<div className="flex items-center gap-3">
							<FaBell className="text-red-400" />

							<h2 className="text-2xl font-bold">Live Alerts</h2>
						</div>

						<div className="mt-8 space-y-5">
							<div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5">
								<div className="flex justify-between">
									<h3 className="font-bold">Harassment Reported</h3>

									<span className="text-red-400">HIGH</span>
								</div>

								<p className="text-gray-400 mt-3">Downtown Area • 5 mins ago</p>
							</div>

							<div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-5">
								<div className="flex justify-between">
									<h3 className="font-bold">Unsafe Activity</h3>

									<span className="text-yellow-400">MEDIUM</span>
								</div>

								<p className="text-gray-400 mt-3">
									Metro Station • 18 mins ago
								</p>
							</div>

							<div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5">
								<div className="flex justify-between">
									<h3 className="font-bold">SOS Triggered</h3>

									<span className="text-blue-400">ACTIVE</span>
								</div>

								<p className="text-gray-400 mt-3">
									University Road • 27 mins ago
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Dashboard;
