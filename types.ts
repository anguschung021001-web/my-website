import { ReactNode } from 'react';

export type EventType = 'transport' | 'food' | 'hotel' | 'sight' | 'shopping';

export interface EventDetails {
  [key: string]: string;
}

export interface ItineraryEvent {
  id: string;
  time: string;
  title: string;
  location: string;
  type: EventType;
  icon: ReactNode;
  image?: string;
  description: string;
  details?: EventDetails;
}

export interface WeatherInfo {
  temp: string;
  condition: string;
  icon: ReactNode;
}

export interface DaySchedule {
  date: string;
  location: string;
  weather: WeatherInfo;
  events: ItineraryEvent[];
}

export interface ItineraryData {
  [key: string]: DaySchedule;
}

export type DayKey = 'day1' | 'day2' | 'day3' | 'day4' | 'day5';