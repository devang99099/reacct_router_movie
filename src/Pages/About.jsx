import React from "react";

const About = () => {
  return (
    <>
      <div className="max-w-4xl mx-auto p-6 mt-10 bg-white rounded-lg shadow-md my-5">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          About Us
        </h1>

        <p className="text-gray-700 text-lg mb-4">
          Welcome to{" "}
          <span className="font-semibold text-green-600">MovieVerse</span> —
          your go-to platform for exploring detailed movie information. Whether
          you're a casual viewer or a hardcore film buff, we provide everything
          from cast and crew details to plot summaries, genres, and ratings.
        </p>

        <p className="text-gray-700 text-lg mb-4">
          Our mission is to make movie discovery simple, enjoyable, and
          accessible. We combine beautiful design with accurate data to deliver
          an experience that’s both informative and visually appealing.
        </p>

        <p className="text-gray-700 text-lg mb-4">
          We believe in the power of storytelling, and movies are one of the
          most powerful mediums to experience that. Our team is passionate about
          cinema and technology, and we’re constantly working to improve and
          expand our features.
        </p>

        <p className="text-gray-700 text-lg mb-4">
          Thank you for visiting MovieVerse. Feel free to explore, discover, and
          fall in love with your next favorite film!
        </p>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Made with ❤️ by the MovieVerse Team
          </p>
        </div>
      </div>
    </>
  );
};

export default About;
