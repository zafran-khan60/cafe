import React from 'react'

const Home2 = () => {
  return (
    <div className="max-w-sm  bg-gray-300 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        className="w-full h-48 object-cover"
        src="https://images.unsplash.com/photo-1770232274485-b35ee5092cbe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8"
        alt="Card"
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-800">
          Card Title
        </h2>

        <p className="text-gray-600 mt-2 text-sm">
          This is a simple card built using React and Tailwind CSS.
          You can use it for products, blogs, or profiles.
        </p>

        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Learn More
        </button>
      </div>
    </div>
  )
}

export default Home2

