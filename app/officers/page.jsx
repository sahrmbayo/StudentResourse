import React from "react";

const officers = [
    {
        name: "John Doe",
        position: "Vice Chancellor",
        image: "/home.jpg",
    },
    {
        name: "Jane Smith",
        position: "Dean of Students",
        image: "/home.jpg",
    },
    {
        name: "Michael Brown",
        position: "Registrar",
        image: "/home.jpg",
    },
];

const OfficersCard = () => {
    return (
        <div className="bg-gray-100 py-10">
            <h1 className="text-3xl font-bold text-center mb-8">University Officials</h1>
            <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {officers.map((officer, index) => (
                    <div
                        key={index}
                        className="bg-white shadow-lg rounded-lg overflow-hidden transform transition duration-300 hover:scale-105"
                    >
                        <img
                            src={officer.image}
                            alt={officer.name}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <h2 className="text-xl font-semibold text-gray-800">{officer.name}</h2>
                            <p className="text-gray-600">{officer.position}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OfficersCard;