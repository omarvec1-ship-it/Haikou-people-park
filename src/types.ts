/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'history'
  | 'flora'
  | 'lakes'
  | 'avifauna'
  | 'museum'
  | 'life'
  | 'geography'
  | 'seasons'
  | 'guide';

export interface PageInfo {
  id: PageId;
  index: number;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
}

export interface HistoricalEvent {
  year: string;
  title: string;
  details: string;
}

export interface BotanicalSpecimen {
  name: string;
  latin: string;
  age?: string;
  location: string;
  description: string;
  characteristic: string;
  iconName: string;
}

export interface WaterScenicSpot {
  name: string;
  side: 'East' | 'West';
  description: string;
  activities: string[];
  tips: string;
}

export interface BirdSpecies {
  name: string;
  category: string;
  habit: string;
  description: string;
}

export interface VisitorComment {
  id: string;
  author: string;
  avatarSeed: string;
  rating: number;
  content: string;
  timestamp: string;
  tag: string;
}

export interface PhotographicSpot {
  name: string;
  time: string;
  description: string;
  visualVibe: string;
  rating: number;
  tags: string[];
}
