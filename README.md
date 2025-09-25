# Addis Eats Map

Addis Eats Map is a web application designed to help users discover and explore local businesses in Addis Ababa. The application provides a map-based interface to visualize business locations, along with filtering and search functionalities to find the perfect spot.

## Features

*   **Interactive Map View:** Businesses are displayed on an interactive map, making it easy to see their locations.
*   **Business Listings:** Browse a comprehensive list of businesses with detailed information.
*   **Advanced Filtering:** Filter businesses by type, neighborhood, vibe, and crowd size.
*   **Search Functionality:** Quickly find businesses by name or keyword.
*   **Business Details:** View detailed information about each business, including address, description, reviews, and photos.
*   **User Authentication:** Sign up and log in to access personalized features.
*   **Add New Businesses:** Registered users can contribute by adding new business listings.
*   **Subscription Model:** A subscription system is in place for premium features.
*   **Dark Mode:** Switch between light and dark themes for a comfortable viewing experience.

## Technologies Used

### Frontend

*   [React](https://reactjs.org/)
*   [Vite](https://vitejs.dev/)
*   [TypeScript](https://www.typescriptlang.org/)
*   [Tailwind CSS](https://tailwindcss.com/)
*   [Shadcn UI](https://ui.shadcn.com/)
*   [Leaflet](https://leafletjs.com/) & [React-Leaflet](https://react-leaflet.js.org/)
*   [React Router](https://reactrouter.com/)
*   [TanStack Query](https://tanstack.com/query/v5)

### Backend

*   [Supabase](https://supabase.io/)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js and npm (or bun) installed on your machine.
*   A Supabase account and project set up.

### Installation

1.  **Clone the repo:**
    ```sh
    git clone https://github.com/your_username/addis-eats-map.git
    cd addis-eats-map
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of your project and add your Supabase project URL and anon key:
    ```
    VITE_SUPABASE_URL=your_supabase_url
    VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Run the development server:**
    ```sh
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

## Available Scripts

In the project directory, you can run:

*   `npm run dev`: Runs the app in the development mode.
*   `npm run build`: Builds the app for production to the `dist` folder.
*   `npm run lint`: Lints the codebase for any errors.
*   `npm run preview`: Serves the production build locally.