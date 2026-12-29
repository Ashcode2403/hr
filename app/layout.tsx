import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Wedding Invitation | Harikrishnan & Reshma',
  description:
    'You are cordially invited to the wedding ceremony of Harikrishnan & Reshma on Friday, 29 January 2027.',

  openGraph: {
    title: 'Wedding Invitation | Harikrishnan & Reshma',
    description: 'Join us for the wedding ceremony on 29 January 2027.',
    images: [
      {
        url: '/images/A.jpeg',
        alt: 'Harikrishnan and Reshma – Wedding Invitation',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Wedding Invitation | Harikrishnan & Reshma',
    description: 'Wedding Ceremony – 29 January 2027.',
    images: ['/images/A.jpeg'],
  },
};
