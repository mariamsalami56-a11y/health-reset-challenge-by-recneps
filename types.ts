import React from 'react';

export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  SHOP = 'shop',
  EVENTS = 'events',
  CONTACT = 'contact'
}

export interface NavItem {
  label: string;
  page: Page;
}

export interface FeatureCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  image?: string;
  wide?: boolean;
}