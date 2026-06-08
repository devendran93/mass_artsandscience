import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const BASEURL = import.meta.env.BASE_URL; 

const Event = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          "https://opensheet.elk.sh/1BXrSqKaHetqjaFRjNOOSM8-zWomNcNMl6A1RywWeYw8/events"
        );

        const data = await response.json();

        const formattedEvents = data.map((item, index) => ({
          id: item.id || index + 1,
          name: item.name || "",
          department: item.department || "",
          venue: item.venue || "",
          date: item.date || "",
          description: item.description || "",
          images: item.images
            ? item.images
                .split(",")
                .map((img) => img.trim())
                .filter(Boolean)
            : [],
        }));

        setEvents(formattedEvents.reverse());
      } catch (error) {
        console.error("Error loading events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">Events</h1>
      </div>

      {loading ? (
        <div className="text-center py-20 text-xl font-semibold">
          Loading Events...
        </div>
      ) : (
        <>
          {/* Event Cards */}
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white border border-fuchsia-600 shadow rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all"
                onClick={() => setSelectedEvent(event)}
              >
                <img
                  src={
                    event.images?.length
                      ? `${BASEURL}/images/events/${event.images[0]}`
                      : `${BASEURL}/images/no-image.jpg`
                  }
                  alt={event.name}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <h2 className="text-lg md:text-xl font-bold text-sky-700">
                    {event.name}
                  </h2>

                  {event.department && (
                    <p className="text-sm text-gray-600 mt-1">
                      <strong>Department:</strong> {event.department}
                    </p>
                  )}

                  <p className="text-sm text-gray-600">
                    <strong>Venue:</strong> {event.venue}
                  </p>

                  <p className="text-sm text-gray-600">
                    <strong>Date:</strong> {event.date}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Modal */}
          {selectedEvent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
              <div className="bg-white w-full max-w-4xl rounded-xl overflow-hidden max-h-[90vh] overflow-y-auto relative">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-2 right-4 text-3xl font-bold text-red-600 z-50"
                >
                  ×
                </button>

                {/* Image Slider */}
                {selectedEvent.images.length > 0 && (
                  <Swiper
                    navigation
                    modules={[Navigation]}
                    className="w-full h-[250px] md:h-[450px]"
                  >
                    {selectedEvent.images.map((image, index) => (
                      <SwiperSlide key={index}>
                        <img
                          src={`${BASEURL}/images/events/${image}`}
                          alt={selectedEvent.name}
                          className="w-full h-full object-contain"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                )}

                {/* Event Details */}
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-sky-700 mb-4">
                    {selectedEvent.name}
                  </h2>

                  {selectedEvent.department && (
                    <p className="mb-2">
                      <strong>Department:</strong>{" "}
                      {selectedEvent.department}
                    </p>
                  )}

                  <p className="mb-2">
                    <strong>Venue:</strong> {selectedEvent.venue}
                  </p>

                  <p className="mb-4">
                    <strong>Date:</strong> {selectedEvent.date}
                  </p>

                  <h3 className="font-semibold text-lg mb-2">
                    Description
                  </h3>

                  <p className="text-gray-700 whitespace-pre-line">
                    {selectedEvent.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Event;