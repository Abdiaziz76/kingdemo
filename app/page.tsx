import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="font-serif text-4xl font-bold text-gray-100 text-center sm:text-left">Kings Developers Demo</h1>
        
        <div className="text-center sm:text-left">
          <p className="text-lg text-gray-1 mb-8">
            Welcome to the Kings Developers real estate funnel demo.
          </p>
          
          <Link 
            href="/projects/kings-courtyard"
            className="bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
          >
            View Kings Courtyard Project →
          </Link>
        </div>

        <div className="mt-8 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-xl font-semibold text-black mb-4">Demo Features:</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>✅ Responsive luxury real estate landing page</li>
            <li>✅ Hero section with compelling CTAs</li>
            <li>✅ Interactive image slider showcase</li>
            <li>✅ Project highlights and amenities</li>
            <li>✅ Flexible financing options section</li>
            <li>✅ Lead capture form (GHL integration ready)</li>
            <li>✅ Mobile-optimized design</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
