export default function OfficersList() {
    const officers = [
      {
        name: "Eda",
        role: "Equity & Inclusion Officer",
        image: "/home.jpg",
      },
      {
        name: "Ana",
        role: "Activities & Engagement Officer",
        image: "/Home.jpg",
      },
      {
        name: "Shaban",
        role: "Education Officer",
        image: "/home.jpg",
      },
    
    ];
  
    return (
      <div className="max-w-md mx-auto space-y-4 p-4 ">
        {officers.map((officer, index) => (
          <div
            key={index}
            className="flex items-center bg-gray-100 rounded-lg shadow-md overflow-hidden"
          >
            {/* Image Section */}
            <img
              src={officer.image}
              alt={officer.name}
              className="w-24 h-24 object-cover rounded-l-lg rounded-br-[50px]"
            />
  
            {/* Text Section */}
            <div className="p-4">
              <h2 className="text-lg font-bold text-gray-900">{officer.name}</h2>
              <p className="text-sm text-gray-600">{officer.role}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
  