export default function Projects() {
  return (
    <main className="min-h-screen bg-[#0b0d17] text-white pt-32 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-10">Projects</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* PROJECT CARD */}
          <div className="glass p-6">
            <h2 className="font-semibold">Project Title</h2>
            <p className="text-sm text-gray-400 mt-2">
              Project description here
            </p>
          </div>

          {/* DUPLICATE FOR MORE PROJECTS */}
        </div>
      </div>
    </main>
  );
}
