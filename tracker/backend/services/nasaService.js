import axios from 'axios';
import Asteroid from '../models/Asteroid.js';
import Alert from '../models/Alert.js';

/**
 * NASA NeoWs API Service
 * Handles fetching, normalizing, and caching asteroid data from NASA
 */

const NASA_API_KEY = process.env.NASA_API_KEY;
const NASA_API_URL = process.env.NASA_NEO_API_URL;

/**
 * Normalize asteroid data from NASA API response to our schema
 */
const normalizeAsteroidData = (nasaData) => {
  const asteroid = {
    nasaId: nasaData.id,
    name: nasaData.name,
    designation: nasaData.designation,
    hazardous: nasaData.is_potentially_hazardous_asteroid,
    pha: nasaData.is_potentially_hazardous_asteroid,
    physicalData: {
      diameter: {
        min: nasaData.estimated_diameter?.kilometers?.estimated_diameter_min,
        max: nasaData.estimated_diameter?.kilometers?.estimated_diameter_max,
        estimated: nasaData.estimated_diameter?.kilometers?.estimated_diameter_max
          ? (nasaData.estimated_diameter.kilometers.estimated_diameter_min +
              nasaData.estimated_diameter.kilometers.estimated_diameter_max) /
            2
          : null
      },
      magnitude: nasaData.absolute_magnitude_h
    },
    closeApproaches: nasaData.close_approach_data?.map(approach => ({
      date: new Date(approach.close_approach_date),
      velocity: {
        kmPerSecond: parseFloat(approach.relative_velocity?.kilometers_per_second),
        kmPerHour: parseFloat(approach.relative_velocity?.kilometers_per_hour),
        milesPerHour: parseFloat(approach.relative_velocity?.miles_per_hour)
      },
      missDistance: {
        astronomical: parseFloat(approach.miss_distance?.astronomical),
        kilometers: parseFloat(approach.miss_distance?.kilometers),
        miles: parseFloat(approach.miss_distance?.miles),
        lunardDistances: parseFloat(approach.miss_distance?.lunar_distance)
      },
      relativeVelocity: parseFloat(approach.relative_velocity?.kilometers_per_second)
    })) || [],
    externalReferences: {
      jpl: nasaData.links?.self
    },
    lastUpdated: new Date(),
    dataSource: 'NASA_NEOWS'
  };

  return asteroid;
};

/**
 * Fetch asteroid feed from NASA API for a specific date range
 * Handles pagination and error recovery
 */
export const fetchAsteroidFeed = async (startDate, endDate) => {
  try {
    if (!NASA_API_KEY) {
      throw new Error('NASA_API_KEY not configured');
    }

    const params = {
      api_key: NASA_API_KEY,
      start_date: startDate.toISOString().split('T')[0],
      end_date: endDate.toISOString().split('T')[0]
    };

    console.log(`📡 Fetching asteroids from ${params.start_date} to ${params.end_date}`);

    const response = await axios.get(NASA_API_URL, { params });

    if (!response.data.near_earth_objects) {
      console.warn('⚠ No asteroid data in NASA response');
      return [];
    }

    // Flatten the date-grouped object into a single array
    const asteroids = [];
    for (const dateKey in response.data.near_earth_objects) {
      asteroids.push(...response.data.near_earth_objects[dateKey]);
    }

    console.log(`✓ Fetched ${asteroids.length} asteroids from NASA`);
    return asteroids;
  } catch (error) {
    console.error('✗ NASA API fetch error:', error.message);
    throw error;
  }
};

/**
 * Process and store asteroid data in database
 * Updates existing records or creates new ones
 */
export const processAndStoreAsteroids = async (nasaAsteroids) => {
  try {
    let createdCount = 0;
    let updatedCount = 0;

    for (const nasaAsteroid of nasaAsteroids) {
      const normalizedData = normalizeAsteroidData(nasaAsteroid);

      // Calculate risk score
      const asteroid = new Asteroid(normalizedData);
      asteroid.calculateRiskScore();

      // Upsert: update if exists, create if new
      const result = await Asteroid.findOneAndUpdate(
        { nasaId: normalizedData.nasaId },
        asteroid.toObject(),
        { upsert: true, new: true }
      );

      if (result.isNew) {
        createdCount++;
      } else {
        updatedCount++;
      }
    }

    console.log(`✓ Stored asteroids: ${createdCount} created, ${updatedCount} updated`);
    return { createdCount, updatedCount };
  } catch (error) {
    console.error('✗ Error storing asteroids:', error.message);
    throw error;
  }
};

/**
 * Initialize daily NASA data feed synchronization
 * This runs periodically to keep asteroid data up-to-date
 */
export const initializeNASADataFeed = () => {
  // Fetch today's and tomorrow's data every 6 hours
  const fetchData = async () => {
    try {
      const today = new Date();
      const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

      const nasaAsteroids = await fetchAsteroidFeed(today, tomorrow);
      await processAndStoreAsteroids(nasaAsteroids);
    } catch (error) {
      console.error('✗ Scheduled NASA data fetch failed:', error.message);
    }
  };

  // Run immediately on startup
  fetchData();

  // Schedule to run every 6 hours
  setInterval(fetchData, 6 * 60 * 60 * 1000);

  console.log('✓ NASA data feed scheduler initialized');
};

/**
 * Search for asteroids by name or criteria
 */
export const searchAsteroids = async (query, filters = {}) => {
  try {
    const searchQuery = {
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { designation: { $regex: query, $options: 'i' } },
        { nasaId: query }
      ]
    };

    // Apply hazard filter
    if (filters.hazardous !== undefined) {
      searchQuery.hazardous = filters.hazardous;
    }

    // Apply risk score filter
    if (filters.minRiskScore !== undefined) {
      searchQuery['riskScore.value'] = { $gte: filters.minRiskScore };
    }

    const asteroids = await Asteroid.find(searchQuery)
      .limit(50)
      .sort({ 'riskScore.value': -1 });

    return asteroids;
  } catch (error) {
    console.error('✗ Search error:', error.message);
    throw error;
  }
};

/**
 * Get upcoming close approaches (next 30 days)
 */
export const getUpcomingCloseApproaches = async (limit = 20) => {
  try {
    const now = new Date();
    const thirtyDaysLater = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const asteroids = await Asteroid.find({
      'closeApproaches.date': {
        $gte: now,
        $lte: thirtyDaysLater
      }
    })
      .sort({ 'riskScore.value': -1, 'closeApproaches.date': 1 })
      .limit(limit);

    // Flatten and sort the close approaches
    const approaches = [];
    asteroids.forEach(asteroid => {
      asteroid.closeApproaches.forEach(approach => {
        if (approach.date >= now && approach.date <= thirtyDaysLater) {
          approaches.push({
            asteroidId: asteroid._id,
            asteroidName: asteroid.name,
            nasaId: asteroid.nasaId,
            hazardous: asteroid.hazardous,
            riskScore: asteroid.riskScore,
            ...approach.toObject()
          });
        }
      });
    });

    return approaches.sort((a, b) => a.date - b.date);
  } catch (error) {
    console.error('✗ Error fetching upcoming approaches:', error.message);
    throw error;
  }
};

export default {
  fetchAsteroidFeed,
  processAndStoreAsteroids,
  initializeNASADataFeed,
  searchAsteroids,
  getUpcomingCloseApproaches
};
