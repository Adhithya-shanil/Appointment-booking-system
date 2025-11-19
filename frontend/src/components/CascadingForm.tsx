import { useState, useEffect } from "react";

interface Service {
  id: string | number;
  name: string;
}

interface Provider {
  id: string | number;
  name: string;
}

interface AppointmentDate {
  id: string | number;
  date: string;
  day: string;
}

export default function CascadingForm() {
  const backend = import.meta.env.VITE_BACKEND_URL as string;

  const [services, setServices] = useState<Service[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [dates, setDates] = useState<AppointmentDate[]>([]);

  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedProvider, setSelectedProvider] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");

  // Load Services on Mount
  useEffect(() => {
    fetch(`${backend}/services`)
      .then((res) => res.json())
      .then((data) => setServices(Array.isArray(data) ? data : []))
      .catch(() => setServices([]));
  }, [backend]);

  // Load Providers when a Service is selected
  useEffect(() => {
    if (!selectedService) return;

    fetch(`${backend}/providers?service=${selectedService}`)
      .then((res) => res.json())
      .then((data) => setProviders(Array.isArray(data) ? data : []))
      .catch(() => setProviders([]));

    setDates([]);
    setSelectedProvider("");
    setSelectedDate("");
  }, [selectedService, backend]);

  // Load Dates when a Provider is selected
  useEffect(() => {
    if (!selectedProvider) return;

    fetch(`${backend}/dates?provider=${selectedProvider}`)
      .then((res) => res.json())
      .then((data) => setDates(Array.isArray(data) ? data : []))
      .catch(() => setDates([]));

    setSelectedDate("");
  }, [selectedProvider, backend]);

  return (
    <div className="flex flex-col">
      <h2 className="text-center m-3 text-black font-bold text-2xl text-shadow-md">
        Book Appointment
      </h2>

      <div className="flex flex-col gap-3">
        {/* Service Selection */}
        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className="bg-white p-2 rounded-md"
        >
          <option value="">Select the service</option>
          {services.map((service) => (
            <option key={service.id} value={String(service.id)}>
              {service.name}
            </option>
          ))}
        </select>

        {/* Provider Selection */}
        <select
          disabled={!selectedService}
          value={selectedProvider}
          onChange={(e) => setSelectedProvider(e.target.value)}
          className="bg-white p-2 rounded-md disabled:bg-gray-200 disabled:cursor-not-allowed"
        >
          <option value="">Select the provider</option>
          {providers.map((provider) => (
            <option key={provider.id} value={String(provider.id)}>
              {provider.name}
            </option>
          ))}
        </select>

        {/* Date Selection */}
        <select
          disabled={!selectedProvider}
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="bg-white p-2 rounded-md disabled:bg-gray-200 disabled:cursor-not-allowed"
        >
          <option value="">Select available date</option>
          {dates.map((dateObj) => (
            <option key={dateObj.id} value={String(dateObj.id)}>
              {dateObj.date} - {dateObj.day}
            </option>
          ))}
        </select>

        {/* Confirmation Button */}
        {selectedDate && (
          <button
            className="bg-gray-500 text-white p-2 rounded-md hover:bg-gray-600 transition-colors mt-2"
            onClick={() => {
              const service = services.find(
                (s) => String(s.id) === selectedService
              );
              const provider = providers.find(
                (p) => String(p.id) === selectedProvider
              );
              const dateObj = dates.find((d) => String(d.id) === selectedDate);

              alert(
                `Appointment booked!
Service: ${service?.name ?? ""}
Provider: ${provider?.name ?? ""}
Date: ${dateObj?.date ?? ""}`
              );
            }}
          >
            Book Appointment
          </button>
        )}
      </div>
    </div>
  );
}
