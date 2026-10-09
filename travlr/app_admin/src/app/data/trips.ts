import { Trip } from '../models/trip';

export const trips: Trip[] = [
  {
    code: 'GR001',
    name: 'Gale Reef',
    length: '7 nights',
    start: '2027-06-01',
    resort: 'Gale Reef Resort',
    perPerson: '$1,999',
    image: 'reef1.jpg',
    description:
      'Gale Reef Sed et augue lorem.In sit amet placerat arcu. Mauris volutpat ipsum ac justo mollis vel vestibulum orci gravida. Vestibulum sit amet porttitor odio. Nulla facilisi. Fusce at pretium felis.'
  },
  {
    code: 'DR001',
    name: "Dawson's Reef",
    length: '7 nights',
    start: '2027-07-01',
    resort: "Dawson's Reef Resort",
    perPerson: '$2,199',
    image: 'reef2.jpg',
    description:
      "Dawson's Reef Integer magna leo, posuere et dignissim vitae, porttitor at odio. Pellentesque a metus nec magna placerat volutpat. Nunc nisi mi, elementum sit amet aliquet quis, tristique quis nisl. Curabitur odio lacus, blandit ut hendrerit."
  },
  {
    code: 'CR001',
    name: "Claire's Reef",
    length: '5 nights',
    start: '2027-08-01',
    resort: "Claire's Reef Resort",
    perPerson: '$1,799',
    image: 'reef3.jpg',
    description:
      "Claire's Reef Donec sed felis risus. Nulla facilisi. Donec a orci tellus, et auctor odio. Fusce ac orci nibh, quis semper arcu. Cras orci neque, euismod et accumsan ac, sagittis molestie lorem. Proin odio sapien, elementum at tempor non."
  }
];