import React, { useState } from 'react';
import Card from '../components/ui/Card';
import ProgressRing from '../components/ui/ProgressRing';
import Badge from '../components/ui/Badge';
import SectionHeader from '../components/ui/SectionHeader';
import IconTile from '../components/ui/IconTile';
import PlanItem from '../components/cards/PlanItem';
import MoodCheckInCard from '../components/cards/MoodCheckInCard';
import RoadmapCard from '../components/cards/RoadmapCard';
import AffirmationCard from '../components/cards/AffirmationCard';
import ToolTile from '../components/cards/ToolTile';
import TherapistCard from '../components/cards/TherapistCard';
import HeroCard from '../components/cards/HeroCard';
import { quickActionTiles, todaysPlan, userProfile } from '../data/mockData';
import { heroData, toolkitItems } from '../data/home';

export default function HomeScreen({
  onNavigateToServices,
  onOpenBooking,
  onSelectService,
  onNavigateToChat,
}) {
  const [plans, setPlans] = useState(todaysPlan);

  const handleTogglePlan = (id) => {
    setPlans((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (item.status === 'play') return { ...item, status: 'completed' };
          if (item.status === 'completed') return { ...item, status: 'pending' };
          return { ...item, status: 'completed' };
        }
        return item;
      })
    );
  };

  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Card */}
      <div className="px-5 pt-1">
        <HeroCard
          greeting={heroData.greeting}
          name={heroData.name}
          tagline={heroData.tagline}
          image={heroData.image}
          sessionText={heroData.sessionText}
        />
      </div>

      {/* 2. White Card: "Your Healing Progress" */}
      <div className="px-5 mt-4">
        <Card
          elevation="elevated"
          rounded="3xl"
          padding="p-4"
          className="border border-[#EBE7FA] bg-white relative z-20"
        >
          <p className="text-xs font-bold text-[#7C7A99] tracking-tight mb-2.5">
            {userProfile.wellnessScoreLabel}
          </p>

          <div className="flex items-center gap-4">
            {/* Circular Progress Ring (Teal to Blue gradient stroke) */}
            <ProgressRing
              percentage={userProfile.wellnessScore}
              size={72}
              strokeWidth={7}
            />

            {/* Score Text and Badge */}
            <div className="flex flex-col justify-center min-w-0 flex-1">
              <h3 className="text-sm font-extrabold text-[#1E1B3A] tracking-tight">
                {userProfile.wellnessStatus}
              </h3>
              <div className="mt-1">
                <Badge variant="success" size="xs">
                  {userProfile.wellnessChange}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* 3. 4 Pastel Tiles: Individual, Couples, Intensives, Workshops (8px gap) */}
      <div className="px-5 mt-4">
        <div className="grid grid-cols-4 gap-2">
          {quickActionTiles.map((tile) => (
            <IconTile
              key={tile.id}
              title={tile.title}
              iconName={tile.iconName}
              bgColor={tile.bgColor}
              accentColor={tile.accentColor}
              onClick={() => {
                if (onSelectService) {
                  onSelectService(tile.id);
                } else if (onNavigateToServices) {
                  onNavigateToServices();
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* [1] NEW SECTION: DAILY MOOD CHECK-IN */}
      <div className="px-5 mt-5">
        <MoodCheckInCard />
      </div>

      {/* 4. "Today’s Plan" + "See All" */}
      <div className="px-5 mt-5">
        <SectionHeader
          title="Today’s Plan"
          actionText="See All"
          onActionClick={onNavigateToServices}
        />

        <div className="flex flex-col gap-2.5">
          {plans.map((item) => (
            <PlanItem
              key={item.id}
              title={item.title}
              subtitle={item.subtitle}
              time={item.time}
              duration={item.duration}
              status={item.status}
              image={item.image}
              onAction={() => handleTogglePlan(item.id)}
            />
          ))}
        </div>
      </div>

      {/* [2] NEW SECTION: HEALING ROADMAP */}
      <div className="px-5 mt-5">
        <SectionHeader
          title="Healing Roadmap"
          actionText="See All"
          onActionClick={onNavigateToServices}
        />
        <RoadmapCard />
      </div>

      {/* [3] NEW SECTION: DAILY AFFIRMATION */}
      <div className="px-5 mt-5">
        <AffirmationCard />
      </div>

      {/* [4] NEW SECTION: TOOLKIT */}
      <div className="px-5 mt-5">
        <SectionHeader
          title="Toolkit"
          actionText="See All"
          onActionClick={onNavigateToServices}
        />
        <div className="grid grid-cols-2 gap-3">
          {toolkitItems.map((tool) => (
            <ToolTile
              key={tool.id}
              title={tool.title}
              duration={tool.duration}
              iconName={tool.iconName}
              bgColor={tool.bgColor}
              iconColor={tool.iconColor}
              onClick={() => {}}
            />
          ))}
        </div>
      </div>

      {/* [5] NEW SECTION: MEET YOUR THERAPIST */}
      <div className="px-5 mt-5">
        <SectionHeader
          title="Meet Your Therapist"
          actionText=""
        />
        <TherapistCard
          onMessage={onNavigateToChat}
          onBook={onOpenBooking}
        />
      </div>
    </div>
  );
}
