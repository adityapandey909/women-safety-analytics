const Admin = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8">

      <h1 className="text-5xl font-black text-purple-400">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6 mt-10">

        <div className="bg-[#0F172A] border border-white/10 rounded-3xl p-8">

          <p className="text-gray-400">
            Total Users
          </p>

          <h1 className="text-5xl font-bold mt-4">
            8,492
          </h1>

        </div>

        <div className="bg-[#0F172A] border border-white/10 rounded-3xl p-8">

          <p className="text-gray-400">
            Reports Reviewed
          </p>

          <h1 className="text-5xl font-bold mt-4">
            1,203
          </h1>

        </div>

        <div className="bg-[#0F172A] border border-white/10 rounded-3xl p-8">

          <p className="text-gray-400">
            Pending Cases
          </p>

          <h1 className="text-5xl font-bold mt-4">
            42
          </h1>

        </div>

      </div>

    </div>
  );
};

export default Admin;