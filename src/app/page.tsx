import Image from "next/image";

const Home = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-100 to-pink-200 p-12">
      <h1 className="text-5xl font-extrabold text-purple-700 mb-6">Home Page</h1>

      <Image
        src="/hero.jpg"
        alt="Hero"
        width={700}
        height={400}
        className="rounded-2xl shadow-lg mb-6"
      />

      <p className="text-lg text-gray-700 text-center max-w-2xl">
        Welcome to the Home page of this Next.js 15 project.  
        Navigate to the About page to learn more about us or visit the Contact page to get in touch.
      </p>
    </main>
  );
};

export default Home;
