export default function UpcomingEvents() {
    const events = [
      {
        title: "Career Fair 2023",
        date: "Oct 15, 2023",
        time: "10:00 AM - 3:00 PM",
        location: "University Center",
        description: "Meet top employers from various industries looking to hire students."
      },
      {
        title: "Study Skills Workshop",
        date: "Oct 18, 2023",
        time: "2:00 PM - 4:00 PM",
        location: "Library Room 203",
        description: "Learn effective study techniques from academic success coaches."
      },
      {
        title: "Mental Health Awareness Week",
        date: "Oct 22-28, 2023",
        time: "All Day",
        location: "Various Locations",
        description: "Workshops and activities focused on student wellbeing."
      }
    ];
  
    return (
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Upcoming Events</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay connected with campus activities and opportunities for growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition duration-300">
                <div className="bg-blue-600 text-white p-4">
                  <h3 className="text-xl font-bold">{event.title}</h3>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-gray-700">{event.date} • {event.time}</span>
                  </div>
                  <div className="flex items-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-gray-700">{event.location}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition duration-300">
                    RSVP Now
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <button className="border-2 border-blue-600 text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-600 hover:text-white transition duration-300">
              View All Events
            </button>
          </div>
        </div>
      </section>
    );
  }