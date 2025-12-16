import React from 'react';

function Hackathons() {
  const hackathons = [
    { id: 1, name: 'AI for Good Hackathon 2024', date: '25/09/2025', prize: '$10,000', participants: '500+' },
    { id: 2, name: 'Web3 Innovation Challenge', date: '10/10/2025', prize: '$15,000', participants: '300+' },
    { id: 3, name: 'HealthTech Summit', date: '15/11/2025', prize: '$8,000', participants: '400+' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Upcoming Hackathons</h1>
          <p className="text-gray-600">Find and join exciting hackathon events</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {hackathons.map(hack => (
            <div key={hack.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6 border-l-4 border-blue-500">
              <h3 className="text-xl font-bold text-gray-800 mb-3">{hack.name}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Date:</strong> {hack.date}</p>
                <p><strong>Prize Pool:</strong> {hack.prize}</p>
                <p><strong>Expected Participants:</strong> {hack.participants}</p>
              </div>
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hackathons;
