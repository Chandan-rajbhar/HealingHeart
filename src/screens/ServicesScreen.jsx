import React, { useState } from 'react';
import SearchBar from '../components/ui/SearchBar';
import SectionHeader from '../components/ui/SectionHeader';
import ServiceCard from '../components/cards/ServiceCard';
import AppointmentCard from '../components/cards/AppointmentCard';
import Chip from '../components/ui/Chip';
import { popularServices, upcomingAppointments } from '../data/mockData';

export default function ServicesScreen({
  onSelectService,
  onOpenBooking,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filterOptions = ['All', 'Therapy', 'Couples', 'Intensives', 'Workshops'];

  const filteredServices = popularServices.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="w-full flex flex-col">
      {/* Search Bar with Filter */}
      <div className="px-5 pt-1 pb-4">
        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search services, therapists, or workshops"
          onFilterClick={() => {
            const nextIdx = (filterOptions.indexOf(selectedFilter) + 1) % filterOptions.length;
            setSelectedFilter(filterOptions[nextIdx]);
          }}
        />

        {/* Filter Pills */}
        <div className="flex items-center gap-2 mt-3 overflow-x-auto no-scrollbar py-0.5">
          {filterOptions.map((filter) => (
            <Chip
              key={filter}
              label={filter}
              active={selectedFilter === filter}
              onClick={() => setSelectedFilter(filter)}
            />
          ))}
        </div>
      </div>

      {/* "Popular Services" Horizontal Carousel */}
      <div className="mt-1">
        <div className="px-5">
          <SectionHeader
            title="Popular Services"
            actionText="See All"
            onActionClick={onOpenBooking}
          />
        </div>

        {/* Carousel container: scrolls horizontally inside frame, scrollbars hidden */}
        <div className="w-full overflow-x-auto no-scrollbar pl-5 pr-5 flex gap-3 py-1.5 scroll-smooth">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              subtitle={service.subtitle}
              price={service.price}
              duration={service.duration}
              image={service.image}
              onSelect={() => onSelectService && onSelectService(service.id)}
            />
          ))}
        </div>
      </div>

      {/* "Upcoming Appointments" + "See All" */}
      <div className="px-5 mt-5">
        <SectionHeader
          title="Upcoming Appointments"
          actionText="See All"
          onActionClick={onOpenBooking}
        />

        <div className="flex flex-col gap-3">
          {upcomingAppointments.map((apt) => (
            <AppointmentCard
              key={apt.id}
              title={apt.title}
              withWhom={apt.withWhom}
              date={apt.date}
              time={apt.time}
              avatar={apt.avatar}
              onClick={onOpenBooking}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
