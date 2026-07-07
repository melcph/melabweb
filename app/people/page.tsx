import Navigation from "../components/nav";
import Footer from "../footer/footer";
import CurrentMembers from "./CurrentMembers";

export default function People() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-20 p-8 dark:bg-opacity-50 dark:bg-black rounded-lg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl font-bold leading-8 py-4 text-gray-900 dark:text-white mb-4 border-b-2">
            Who we are
          </h2>

          <div className="flex flex-wrap justify-center">
            <CurrentMembers />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
