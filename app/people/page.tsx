import Navigation from "@/components/nav";
import CurrentMembers from "@/components/CurrentMembers";

const People = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20 p-8 dark:bg-opacity-50 dark:bg-black rounded-lg">
        <div className="max-w-7xl mx-auto">
          <CurrentMembers />
        </div>
      </div>
    </div>
  );
};

export default People;
