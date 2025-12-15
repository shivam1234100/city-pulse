export interface News {
  title: string;
  description: string;
  image: string;
  url: string;
  date: string;
  source: string;
}

export interface City {
  name: string;
  query: string;
  image: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
}

export const CITIES: City[] = [
  {
    name: 'New York',
    query: 'New York',
    image: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=800&q=80'
  },
  {
    name: 'London',
    query: 'London',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80'
  },
  {
    name: 'Tokyo',
    query: 'Tokyo',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80'
  },
  {
    name: 'Delhi',
    query: 'Delhi',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/India_Gate_in_New_Delhi_03-2016.jpg/800px-India_Gate_in_New_Delhi_03-2016.jpg'
  },
  {
    name: 'Sydney',
    query: 'Sydney',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80'
  },
];
