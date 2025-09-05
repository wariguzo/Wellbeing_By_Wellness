// frontend/src/pages/Home.jsx
export default function Home() {
  return (
    <div
      className="flex flex-col items-center justify-center text-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/Wellness.jpg')", // ✅ served from frontend/public
      }}
    >
      <div className="bg-white bg-opacity-70 p-8 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold mb-4 text-green-800">
          Welcome to Wellbeing By Wellness 🌱
        </h1>
        <p className="text-gray-700 text-lg max-w-xl">
          Discover premium supplements designed to support your health and wellness journey.  
          Browse our Protein, Electrolytes, and Super Greens in the Products section.
        </p>
      </div>
    </div>
  );
}
