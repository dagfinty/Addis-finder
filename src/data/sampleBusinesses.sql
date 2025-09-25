-- Insert sample businesses and spots for Addis Ababa with correct neighborhood values
INSERT INTO businesses (name, type, neighborhood, address, description, has_website, website_url, phone_number, marketing_budget_min, marketing_budget_max, estimated_spend_min, estimated_spend_max, latitude, longitude, established_year) VALUES
-- Popular Cafes and Restaurants
('Tomoca Coffee', 'cafe', 'arada', 'Piazza, Addis Ababa', 'Traditional Ethiopian coffee house serving authentic coffee since 1953', true, 'https://tomocacoffee.com', '+251-11-155-1759', 5000, 15000, 50, 200, 9.0317, 38.7468, 1953),
('Yod Abyssinia', 'restaurant', 'bole', 'Bole Road, Addis Ababa', 'Traditional Ethiopian restaurant with cultural shows and authentic cuisine', true, 'https://yodabyssinia.com', '+251-11-661-2985', 10000, 30000, 300, 800, 9.0184, 38.7571, 1990),
('Lime Tree', 'restaurant', 'kirkos', 'Kazanchis, Addis Ababa', 'Upscale international cuisine restaurant with garden seating', true, 'https://limetreeaddis.com', '+251-11-550-8989', 15000, 40000, 400, 1200, 9.0367, 38.7578, 2005),
('Cafe Mokarar', 'cafe', 'bole', 'Bole Atlas, Addis Ababa', 'Modern coffee shop with excellent pastries and wifi', false, null, '+251-91-123-4567', 3000, 8000, 30, 150, 9.0145, 38.7614, 2010),
('Dashen Traditional Restaurant', 'restaurant', 'addis-ketema', 'Merkato, Addis Ababa', 'Family-owned restaurant serving traditional Ethiopian dishes', false, null, '+251-11-551-2345', 2000, 8000, 150, 400, 9.0370, 38.7220, 1985),
('Sheger Gebeta', 'restaurant', 'bole', 'Bole Japan, Addis Ababa', 'A restaurant with a focus on traditional Ethiopian food.', true, 'https://shegergebeta.com', '+251 91 123 4567', 4000, 9000, 400, 1000, 9.0080, 38.7850, 2022),

-- Cultural and Art Spots
('National Museum of Ethiopia', 'art', 'kirkos', 'Arat Kilo, Addis Ababa', 'Home to Lucy fossil and Ethiopian cultural artifacts', true, 'https://nationalmuseumethiopia.org', '+251-11-155-7654', 1000, 5000, 50, 100, 9.0367, 38.7621, 1944),
('Red Terror Martyrs Memorial Museum', 'art', 'kirkos', 'Meskel Square, Addis Ababa', 'Memorial museum documenting Ethiopian history', true, 'https://redterrormuseum.org', '+251-11-551-8765', 1000, 3000, 30, 80, 9.0120, 38.7634, 2010),
('Ethnological Museum', 'art', 'kirkos', 'Addis Ababa University, Arat Kilo', 'Museum showcasing Ethiopian ethnic diversity and culture', true, 'https://www.aau.edu.et', '+251-11-123-9876', 500, 2000, 20, 60, 9.0367, 38.7621, 1963),

-- Entertainment and Nightlife
('Gaslight', 'lounge', 'bole', 'Bole Road, Addis Ababa', 'Popular nightclub and lounge with live music', true, 'https://gaslightaddis.com', '+251-91-234-5678', 8000, 25000, 200, 600, 9.0184, 38.7571, 2008),
('H2O Lounge', 'lounge', 'kirkos', 'Kazanchis, Addis Ababa', 'Rooftop lounge with city views and cocktails', false, null, '+251-91-345-6789', 6000, 20000, 150, 500, 9.0367, 38.7578, 2012),

-- Parks and Recreation
('Unity Park', 'park', 'kirkos', 'National Palace, Addis Ababa', 'Beautiful park with gardens, zoo, and cultural sites', true, 'https://unitypark.gov.et', '+251-11-157-1234', 2000, 8000, 100, 300, 9.0411, 38.7639, 2019),
('Entoto Park', 'park', 'gulele', 'Entoto Mountain, Addis Ababa', 'Mountain park with hiking trails and panoramic city views', false, null, '+251-91-456-7890', 1000, 5000, 50, 150, 9.0650, 38.7300, 1995),

-- Shopping and Malls
('Edna Mall', 'mall', 'bole', 'Bole Road, Addis Ababa', 'Modern shopping mall with international and local brands', true, 'https://ednamall.com', '+251-11-661-5678', 20000, 60000, 100, 500, 9.0076, 38.7614, 2014),
('Friendship Shopping Center', 'mall', 'addis-ketema', 'Merkato, Addis Ababa', 'Local shopping center with traditional goods and crafts', false, null, '+251-11-551-9012', 5000, 15000, 50, 200, 9.0370, 38.7220, 2000);