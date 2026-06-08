import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BASEURL = import.meta.env.BASE_URL;

const DepartmentEvent = ({ departmentName }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://opensheet.elk.sh/1BXrSqKaHetqjaFRjNOOSM8-zWomNcNMl6A1RywWeYw8/events"
    )
      .then((res) => res.json())
      .then((data) => {
        const filteredEvents = data
          .filter(
            (item) =>
              item.department &&
              item.department
                .toLowerCase()
                .includes(departmentName.toLowerCase())
          )
          .reverse()
          .slice(0, 6);

        setEvents(filteredEvents);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading department events:", err);
        setLoading(false);
      });
  }, [departmentName]);

  if (loading) {
    return (
      <div className="text-center py-10">
        Loading Events...
      </div>
    );
  }

  return (
    <section className="py-8">
      <h2 className="text-3xl text-center font-bold text-sky-700 mb-6">
        Our Events
      </h2>

      {events.length === 0 ? (
        <div className="text-center text-gray-500">
          No events available for {departmentName}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <Link
              key={`${event.id}-${index}`}
              to="/events"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition duration-300 h-full">
                <img
                  src={
                    event.images
                      ? `${BASEURL}/images/events/${
                          event.images.split(",")[0].trim()
                        }`
                      : `${BASEURL}/images/no-image.jpg`
                  }
                  alt={event.name}
                  className="w-full h-52 object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                    {event.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    {event.date}
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    {event.venue}
                  </p>

                  <p className="text-gray-700 mt-3 text-sm">
                    {event.description?.length > 140
                      ? event.description.substring(0, 140) + "..."
                      : event.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default DepartmentEvent;