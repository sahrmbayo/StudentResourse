export default function About() {
    return (
      <div className="min-h-screen bg-blue-50 p-6">
        {/* Header */}
        <h2 className="text-4xl font-bold text-blue-600 text-center md:text-2xl">About Us</h2>
        <p className="mt-2 text-gray-700 text-center max-w-md mx-auto">
          Learn more about the Student Union Government (SUG) at Njala University and our mission to serve students.
        </p>
        
        {/* Mission & Vision */}
        <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-blue-600">Our Mission</h3>
          <p className="mt-2 text-gray-700">
            To represent and advocate for student interests, promote academic excellence, and foster a sense of unity among students.
          </p>
        </div>
        
        <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-blue-600">Our Vision</h3>
          <p className="mt-2 text-gray-700">
            To create a supportive and engaging student community that empowers individuals for leadership and success.
          </p>
        </div>
        
        {/* Executive Members */}
        <div className="mt-6">
          <h3 className="text-2xl font-bold text-blue-600 text-center">Executive Members</h3>
          <p className="mt-2 text-gray-700 text-center max-w-md mx-auto">
            Meet the student leaders working to improve campus life.
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h4 className="text-xl font-bold text-blue-600">Ibrahim Saffa</h4>
              <p className="text-gray-700">SUG President</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h4 className="text-xl font-bold text-blue-600">Maire saffa</h4>
              <p className="text-gray-700">Vice President</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <h4 className="text-xl font-bold text-blue-600">Seya</h4>
              <p className="text-gray-700">General Secretary</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  