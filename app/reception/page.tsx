import type { Metadata } from 'next';
import Invitation from '../Invitation';

export const metadata: Metadata = {
  title: 'Wedding Reception Invitation | Harikrishnan & Reshma',
  description:
    'You are cordially invited to the wedding reception of Harikrishnan & Reshma on Sunday, 31 January 2027.',

  openGraph: {
    title: 'Wedding Reception Invitation | Harikrishnan & Reshma',
    description: 'Join us for the Wedding Reception on 31 January 2027.',
    images: [
      {
        url: '/images/A.jpeg',
        alt: 'Harikrishnan and Reshma – Wedding Reception',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Wedding Reception Invitation | Harikrishnan & Reshma',
    description: 'Wedding Reception – 31 January 2027.',
    images: ['/images/A.jpeg'],
  },
};

export default function ReceptionPage() {
  return <Invitation receptionOnly />;
}
