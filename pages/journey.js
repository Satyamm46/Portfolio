export default function Journey() {
  return (
    <main className="min-h-screen bg-[#0b0d17] text-white pt-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-10">My Journey</h1>

        <div className="space-y-6">
          <div className="glass p-6">
            <h2 className="font-semibold">2022</h2>
            <p className="text-gray-400">
              Journey milestone here
            </p>
          </div>

          <div className="glass p-6">
            <h2 className="font-semibold">2023</h2>
            <p className="text-gray-400">
              Another milestone here
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
