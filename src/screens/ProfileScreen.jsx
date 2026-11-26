import React, { useState } from 'react';
import Avatar from '../components/ui/Avatar';
import SectionHeader from '../components/ui/SectionHeader';
import SegmentedTabs from '../components/ui/SegmentedTabs';
import StatCard from '../components/cards/StatCard';
import MetricCard from '../components/cards/MetricCard';
import AchievementCard from '../components/cards/AchievementCard';
import { userProfile, progressMetrics, achievements } from '../data/mockData';
import profileBg from '../assets/profile-bg.jpg';

export default function ProfileScreen() {
  const [activePeriod, setActivePeriod] = useState('Month');

  const currentMetrics = progressMetrics[activePeriod] || progressMetrics.Month;

  return (
    <div className="w-full flex flex-col">
      {/* Curved Purple Header Banner with Real Background Image */}
      <div className="w-full relative pt-20 pb-12 rounded-b-[44px] flex flex-col items-center justify-center text-white px-5 shadow-sm overflow-hidden bg-[#6D5BFF]">
        {/* Real therapy / mindfulness background image */}
        <img
          src={profileBg}
          alt="Healing space background"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Purple / Indigo gradient overlay to match Vellora palette & maintain high contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#5643ED]/80 via-[#6D5BFF]/75 to-[#8A79FF]/85 backdrop-blur-[1px] pointer-events-none" />

        {/* Soft atmospheric ambient light */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-950/20 rounded-full blur-xl pointer-events-none" />

        {/* User Avatar with white ring and edit pencil badge */}
        <div className="relative mt-1 z-10">
          <Avatar
            src={userProfile.avatar}
            alt={userProfile.name}
            size="xl"
            border={true}
            editBadge={true}
          />
        </div>
      </div>

      {/* User Name & Email */}
      <div className="flex flex-col items-center text-center mt-3 px-5">
        <h2 className="text-lg font-extrabold text-[#1E1B3A] tracking-tight">
          {userProfile.name}
        </h2>
        <p className="text-xs text-[#7C7A99] font-medium mt-0.5">
          {userProfile.email}
        </p>
      </div>

      {/* 3 Stat Tiles (Weeks Active, Completed, Achievements) */}
      <div className="px-5 mt-4">
        <div className="grid grid-cols-3 gap-2.5">
          <StatCard
            value={userProfile.stats.weeksActive.value}
            label={userProfile.stats.weeksActive.label}
            iconName="Heart"
            iconColor="#6D5BFF"
            bgColor="#F0EDFF"
          />
          <StatCard
            value={userProfile.stats.completed.value}
            label={userProfile.stats.completed.label}
            iconName="CheckCircle2"
            iconColor="#4F46E5"
            bgColor="#EDE9FE"
          />
          <StatCard
            value={userProfile.stats.achievements.value}
            label={userProfile.stats.achievements.label}
            iconName="Award"
            iconColor="#7C3AED"
            bgColor="#F3E8FF"
          />
        </div>
      </div>

      {/* "My Progress" Section with Segmented Tabs and 2x2 Metric Cards */}
      <div className="px-5 mt-5">
        <SectionHeader
          title="My Progress"
          actionText="See Details"
          onActionClick={() => {}}
        />

        {/* Week / Month / Year Segmented Tabs */}
        <SegmentedTabs
          tabs={['Week', 'Month', 'Year']}
          activeTab={activePeriod}
          onTabChange={setActivePeriod}
          className="mb-3.5"
        />

        {/* 2x2 Grid of 4 Metric Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          {currentMetrics.map((metric) => (
            <MetricCard
              key={metric.id}
              title={metric.title}
              current={metric.current}
              subtitle={metric.subtitle}
              percentage={metric.percentage}
              iconName={metric.iconName}
              iconColor={metric.iconColor}
              iconBg={metric.iconBg}
              barColor={metric.barColor}
            />
          ))}
        </div>
      </div>

      {/* "Achievements" Row with 4 colored badges */}
      <div className="px-5 mt-5">
        <SectionHeader
          title="Achievements"
          actionText="See All"
          onActionClick={() => {}}
        />

        <div className="grid grid-cols-4 gap-2">
          {achievements.map((ach) => (
            <AchievementCard
              key={ach.id}
              title={ach.title}
              subtitle={ach.subtitle}
              iconName={ach.iconName}
              iconColor={ach.iconColor}
              bgColor={ach.bgColor}
              textColor={ach.textColor}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
