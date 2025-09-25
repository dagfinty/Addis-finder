import { Business } from "../types/business";

export const mockBusinesses: Business[] = [
  {
    id: "1",
    name: "Habesha Restaurant",
    type: "restaurant",
    neighborhood: "bole",
    address: "Bole Road, Addis Ababa",
    coordinates: {
      lat: 9.0105,
      lng: 38.7651,
    },
    marketingBudget: {
      min: 3000,
      max: 8000,
    },
    estimatedSpend: {
      min: 300,
      max: 800,
    },
    phoneNumber: "+251 91 234 5678",
    description: "Traditional Ethiopian cuisine in a modern setting",
    establishedYear: 2010,
    hasWebsite: true,
    websiteUrl: "https://habesharestaurant.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/habesharestaurant" },
      { platform: "instagram", url: "https://instagram.com/habesharestaurant" }
    ],
    vibeTags: ["traditional", "family-friendly", "cozy"],
    crowdSizes: ["couples", "small-groups", "large-groups"],
    reviews: [
      {
        id: "r1",
        userId: "u1",
        username: "Abebe",
        rating: 5,
        comment: "Authentic Ethiopian food with great service. The coffee ceremony was amazing!",
        date: "2023-05-10",
        photos: [
          "https://source.unsplash.com/photo-1472396961693-142e6e269027"
        ]
      }
    ]
  },
  {
    id: "2",
    name: "Merkato Jewelers",
    type: "jewelry",
    neighborhood: "addis-ketema",
    address: "Merkato Market, Addis Ababa",
    coordinates: {
      lat: 9.0356,
      lng: 38.7468,
    },
    marketingBudget: {
      min: 2000,
      max: 5000,
    },
    estimatedSpend: {
      min: 1000,
      max: 10000,
    },
    description: "Traditional and modern Ethiopian jewelry designs",
    establishedYear: 1998,
    hasWebsite: false,
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/merkatojewelers" }
    ],
    vibeTags: ["traditional", "artistic"],
    crowdSizes: ["solo", "couples"]
  },
  {
    id: "3",
    name: "Tomoca Coffee",
    type: "cafe",
    neighborhood: "kirkos",
    address: "Churchill Avenue, Addis Ababa",
    coordinates: {
      lat: 9.0131,
      lng: 38.7575,
    },
    marketingBudget: {
      min: 4000,
      max: 10000,
    },
    estimatedSpend: {
      min: 100,
      max: 300,
    },
    phoneNumber: "+251 91 987 6543",
    description: "Premium Ethiopian coffee house",
    establishedYear: 1953,
    hasWebsite: true,
    websiteUrl: "https://tomocacoffee.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/tomocacoffee" },
      { platform: "instagram", url: "https://instagram.com/tomocacoffee" },
      { platform: "twitter", url: "https://twitter.com/tomocacoffee" }
    ],
    vibeTags: ["trendy", "cozy", "quiet"],
    crowdSizes: ["solo", "couples", "small-groups"],
    reviews: [
      {
        id: "r2",
        userId: "u2",
        username: "Sara",
        rating: 4,
        comment: "Best coffee in town! Great place to work from with reliable WiFi.",
        date: "2023-06-12"
      }
    ]
  },
  {
    id: "4",
    name: "Yeshi's Salon",
    type: "salon",
    neighborhood: "yeka",
    address: "Yeka Sub-city, Addis Ababa",
    coordinates: {
      lat: 9.0267,
      lng: 38.8013,
    },
    marketingBudget: {
      min: 1000,
      max: 3000,
    },
    estimatedSpend: {
      min: 500,
      max: 2000,
    },
    description: "Traditional and modern hair styling",
    establishedYear: 2015,
    hasWebsite: false,
    socialMedia: [],
    vibeTags: ["trendy"],
    crowdSizes: ["solo"]
  },
  {
    id: "5",
    name: "Addis Electronics",
    type: "electronics",
    neighborhood: "bole",
    address: "Bole Medhanialem, Addis Ababa",
    coordinates: {
      lat: 9.0079,
      lng: 38.7582,
    },
    marketingBudget: {
      min: 5000,
      max: 12000,
    },
    estimatedSpend: {
      min: 1000,
      max: 50000,
    },
    phoneNumber: "+251 91 111 2222",
    description: "Electronics repair and retail shop",
    establishedYear: 2005,
    hasWebsite: true,
    websiteUrl: "https://addiselectronics.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/addiselectronics" }
    ]
  },
  {
    id: "6",
    name: "Abyssinia Traditional Clothing",
    type: "clothing",
    neighborhood: "arada",
    address: "Piassa, Addis Ababa",
    coordinates: {
      lat: 9.0377,
      lng: 38.7511,
    },
    marketingBudget: {
      min: 3000,
      max: 7000,
    },
    estimatedSpend: {
      min: 500,
      max: 3000,
    },
    description: "Traditional Ethiopian clothing and textiles",
    establishedYear: 1989,
    hasWebsite: false,
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/abyssiniaclothing" },
      { platform: "instagram", url: "https://instagram.com/abyssiniaclothing" }
    ],
    vibeTags: ["traditional", "artistic"],
    crowdSizes: ["solo", "couples"]
  },
  {
    id: "7",
    name: "Meskel Grocery",
    type: "grocery",
    neighborhood: "nifas-silk-lafto",
    address: "Nifas Silk Lafto, Addis Ababa",
    coordinates: {
      lat: 8.9989,
      lng: 38.7468,
    },
    marketingBudget: {
      min: 2000,
      max: 6000,
    },
    estimatedSpend: {
      min: 100,
      max: 1000,
    },
    phoneNumber: "+251 91 333 4444",
    description: "Local grocery store with fresh produce",
    establishedYear: 2008,
    hasWebsite: false,
    socialMedia: [],
    crowdSizes: ["solo", "small-groups"]
  },
  {
    id: "8",
    name: "Selam Bakery",
    type: "bakery",
    neighborhood: "kolfe-keranio",
    address: "Kolfe Keranio, Addis Ababa",
    coordinates: {
      lat: 9.0176,
      lng: 38.7232,
    },
    marketingBudget: {
      min: 1500,
      max: 4000,
    },
    estimatedSpend: {
      min: 50,
      max: 300,
    },
    description: "Fresh bread and pastries daily",
    establishedYear: 2012,
    hasWebsite: true,
    websiteUrl: "https://selambakery.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/selambakery" },
      { platform: "instagram", url: "https://instagram.com/selambakery" }
    ],
    vibeTags: ["cozy", "family-friendly"],
    crowdSizes: ["solo", "small-groups"],
    reviews: [
      {
        id: "r3",
        userId: "u3",
        username: "Tadesse",
        rating: 5,
        comment: "Best bread in the city! Their dabo is amazing.",
        date: "2023-07-05"
      }
    ]
  },
  {
    id: "9",
    name: "Getu's Barbershop",
    type: "barbershop",
    neighborhood: "lideta",
    address: "Lideta Sub-city, Addis Ababa",
    coordinates: {
      lat: 9.0146,
      lng: 38.7392,
    },
    marketingBudget: {
      min: 1000,
      max: 2500,
    },
    estimatedSpend: {
      min: 200,
      max: 500,
    },
    phoneNumber: "+251 91 555 6666",
    description: "Modern haircuts and traditional shaves",
    establishedYear: 2017,
    hasWebsite: false,
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/getubarbershop" }
    ],
    vibeTags: ["trendy"],
    crowdSizes: ["solo"]
  },
  {
    id: "10",
    name: "Desta Art Gallery",
    type: "art",
    neighborhood: "kirkos",
    address: "Arat Kilo, Addis Ababa",
    coordinates: {
      lat: 9.0167,
      lng: 38.7631,
    },
    marketingBudget: {
      min: 2500,
      max: 8000,
    },
    estimatedSpend: {
      min: 0,
      max: 20000,
    },
    description: "Contemporary Ethiopian art and handicrafts",
    establishedYear: 2001,
    hasWebsite: true,
    websiteUrl: "https://destaartgallery.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/destaartgallery" },
      { platform: "instagram", url: "https://instagram.com/destaartgallery" },
      { platform: "twitter", url: "https://twitter.com/destaartgallery" }
    ],
    vibeTags: ["artistic", "quiet", "traditional"],
    crowdSizes: ["solo", "couples", "small-groups"],
    reviews: [
      {
        id: "r4",
        userId: "u4",
        username: "Makeda",
        rating: 5,
        comment: "Beautiful collection of Ethiopian art. The staff is very knowledgeable.",
        date: "2023-04-20",
        photos: [
          "https://source.unsplash.com/photo-1466721591366-2d5fba72006d"
        ]
      }
    ]
  },
  {
    id: "11",
    name: "Ezana Furniture",
    type: "furniture",
    neighborhood: "akaki-kaliti",
    address: "Akaki Kaliti, Addis Ababa",
    coordinates: {
      lat: 8.9090,
      lng: 38.7575,
    },
    marketingBudget: {
      min: 4000,
      max: 10000,
    },
    estimatedSpend: {
      min: 3000,
      max: 50000,
    },
    phoneNumber: "+251 91 777 8888",
    description: "Handcrafted wooden furniture",
    establishedYear: 1995,
    hasWebsite: true,
    websiteUrl: "https://ezanafurniture.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/ezanafurniture" },
      { platform: "instagram", url: "https://instagram.com/ezanafurniture" }
    ],
    vibeTags: ["traditional", "artistic"]
  },
  {
    id: "12",
    name: "Tiya Tailor",
    type: "tailor",
    neighborhood: "gulele",
    address: "Gulele Sub-city, Addis Ababa",
    coordinates: {
      lat: 9.0543,
      lng: 38.7427,
    },
    marketingBudget: {
      min: 1500,
      max: 3500,
    },
    estimatedSpend: {
      min: 300,
      max: 2000,
    },
    description: "Custom clothing and alterations",
    establishedYear: 2009,
    hasWebsite: false,
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/tiyatailor" }
    ]
  },
  {
    id: "13",
    name: "Addis View Lounge",
    type: "lounge",
    neighborhood: "bole",
    address: "Bole Atlas, Addis Ababa",
    coordinates: {
      lat: 9.0150,
      lng: 38.7890,
    },
    marketingBudget: {
      min: 5000,
      max: 15000,
    },
    estimatedSpend: {
      min: 500,
      max: 2000,
    },
    phoneNumber: "+251 91 222 3333",
    description: "Rooftop lounge with panoramic city views",
    establishedYear: 2018,
    hasWebsite: true,
    websiteUrl: "https://addisviewlounge.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/addisviewlounge" },
      { platform: "instagram", url: "https://instagram.com/addisviewlounge" }
    ],
    vibeTags: ["romantic", "trendy", "energetic"],
    crowdSizes: ["couples", "small-groups"],
    reviews: [
      {
        id: "r5",
        userId: "u5",
        username: "Yonas",
        rating: 5,
        comment: "Best views in the city! Great place for a date night.",
        date: "2023-08-15"
      }
    ]
  },
  {
    id: "14",
    name: "Unity Park",
    type: "park",
    neighborhood: "arada",
    address: "Menelik Palace, Addis Ababa",
    coordinates: {
      lat: 9.0341,
      lng: 38.7634,
    },
    marketingBudget: {
      min: 8000,
      max: 20000,
    },
    estimatedSpend: {
      min: 200,
      max: 500,
    },
    phoneNumber: "+251 91 444 5555",
    description: "Historical park with gardens and museum",
    establishedYear: 2019,
    hasWebsite: true,
    websiteUrl: "https://unitypark.gov.et",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/unityparkethiopia" },
      { platform: "instagram", url: "https://instagram.com/unityparkethiopia" },
      { platform: "twitter", url: "https://twitter.com/unityparketh" }
    ],
    vibeTags: ["outdoor", "family-friendly", "traditional"],
    crowdSizes: ["couples", "small-groups", "large-groups"],
    reviews: [
      {
        id: "r6",
        userId: "u6",
        username: "Hiwot",
        rating: 4,
        comment: "Beautiful gardens and interesting history. Great for families!",
        date: "2023-09-01",
        photos: [
          "https://source.unsplash.com/photo-1535268647677-300dbf3d78d1"
        ]
      }
    ]
  },
  {
    id: "15",
    name: "Edna Mall",
    type: "mall",
    neighborhood: "bole",
    address: "Bole Road, Addis Ababa",
    coordinates: {
      lat: 9.0099,
      lng: 38.7847,
    },
    marketingBudget: {
      min: 10000,
      max: 30000,
    },
    estimatedSpend: {
      min: 200,
      max: 5000,
    },
    phoneNumber: "+251 91 666 7777",
    description: "Modern shopping mall with cinema and entertainment",
    establishedYear: 2008,
    hasWebsite: true,
    websiteUrl: "https://ednamall.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/ednamall" },
      { platform: "instagram", url: "https://instagram.com/ednamall" }
    ],
    vibeTags: ["energetic", "family-friendly", "trendy"],
    crowdSizes: ["solo", "couples", "small-groups", "large-groups"],
    reviews: [
      {
        id: "r7",
        userId: "u7",
        username: "Daniel",
        rating: 4,
        comment: "Great place to hang out with friends. The cinema is awesome!",
        date: "2023-10-05"
      }
    ]
  },
  {
    id: "16",
    name: "Sheger Gebeta",
    type: "restaurant",
    neighborhood: "bole",
    address: "Bole Japan, Addis Ababa",
    coordinates: {
      lat: 9.0080,
      lng: 38.7850,
    },
    marketingBudget: {
      min: 4000,
      max: 9000,
    },
    estimatedSpend: {
      min: 400,
      max: 1000,
    },
    phoneNumber: "+251 91 123 4567",
    description: "A restaurant with a focus on traditional Ethiopian food.",
    establishedYear: 2022,
    hasWebsite: true,
    websiteUrl: "https://shegergebeta.com",
    socialMedia: [
      { platform: "facebook", url: "https://facebook.com/shegergebeta" },
      { platform: "instagram", url: "https://instagram.com/shegergebeta" }
    ],
    vibeTags: ["traditional", "family-friendly"],
    crowdSizes: ["small-groups", "large-groups"],
    reviews: [
      {
        id: "r8",
        userId: "u8",
        username: "Dawit",
        rating: 5,
        comment: "Amazing food and great atmosphere. Highly recommend the special kitfo.",
        date: "2023-11-10"
      }
    ]
  }
];

export const businessTypes = [
  { value: 'all', label: 'All Types' },
  { value: 'restaurant', label: 'Restaurants' },
  { value: 'cafe', label: 'Cafés' },
  { value: 'retail', label: 'Retail Shops' },
  { value: 'salon', label: 'Salon' },
  { value: 'barbershop', label: 'Barbershops' },
  { value: 'tailor', label: 'Tailors' },
  { value: 'bakery', label: 'Bakeries' },
  { value: 'grocery', label: 'Groceries' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'jewelry', label: 'Jewelry' },
  { value: 'art', label: 'Art Galleries' },
  { value: 'furniture', label: 'Furniture' },
  { value: 'lounge', label: 'Lounges' },
  { value: 'park', label: 'Parks' },
  { value: 'mall', label: 'Malls' },
  { value: 'other', label: 'Others' }
];

export const neighborhoods = [
  { value: 'all', label: 'All Neighborhoods' },
  { value: 'bole', label: 'Bole' },
  { value: 'kirkos', label: 'Kirkos' },
  { value: 'arada', label: 'Arada' },
  { value: 'yeka', label: 'Yeka' },
  { value: 'gulele', label: 'Gulele' },
  { value: 'lideta', label: 'Lideta' },
  { value: 'kolfe-keranio', label: 'Kolfe Keranio' },
  { value: 'nifas-silk-lafto', label: 'Nifas Silk Lafto' },
  { value: 'akaki-kaliti', label: 'Akaki Kaliti' },
  { value: 'addis-ketema', label: 'Addis Ketema' }
];

export const vibeTagOptions = [
  { value: 'all', label: 'All Vibes' },
  { value: 'romantic', label: 'Romantic' },
  { value: 'family-friendly', label: 'Family-Friendly' },
  { value: 'energetic', label: 'Energetic' },
  { value: 'quiet', label: 'Quiet' },
  { value: 'trendy', label: 'Trendy' },
  { value: 'traditional', label: 'Traditional' },
  { value: 'artistic', label: 'Artistic' },
  { value: 'outdoor', label: 'Outdoor' },
  { value: 'cozy', label: 'Cozy' }
];

export const crowdSizeOptions = [
  { value: 'all', label: 'All Group Sizes' },
  { value: 'solo', label: 'Solo' },
  { value: 'couples', label: 'Couples' },
  { value: 'small-groups', label: 'Small Groups (3-6)' },
  { value: 'large-groups', label: 'Large Groups (6+)' },
  { value: 'any', label: 'Any Size' }
];