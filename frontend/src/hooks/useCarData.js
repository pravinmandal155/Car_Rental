import { useState, useEffect } from 'react';
import { carService } from '../services/api';

export const useCarData = (filters = {}) => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await carService.getAllCars(filters);
        setCars(data.cars || data);
      } catch (err) {
        console.error('Failed to fetch cars:', err);
        // Don't set error if it's a rate limit or network issue - let fallback data show
        if (!err.message.includes('Rate limit') && !err.message.includes('Network error')) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [filters]);

  const refreshCars = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await carService.getAllCars(filters);
      setCars(data.cars || data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to refresh cars:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    cars,
    loading,
    error,
    refreshCars,
  };
};

export const useCarById = (carId) => {
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCar = async () => {
      if (!carId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await carService.getCarById(carId);
        setCar(data);
      } catch (err) {
        setError(err.message);
        console.error('Failed to fetch car:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [carId]);

  return {
    car,
    loading,
    error,
  };
};

// Fallback categories data
const fallbackCategories = [
  'Sedan',
  'SUV',
  'Hatchback',
  'Coupe',
  'Convertible',
  'Wagon',
  'Van',
  'Truck'
];

export const useCarCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await carService.getCategories();
        setCategories(data);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
        // Use fallback data for rate limit or network issues
        if (err.message.includes('Rate limit') || err.message.includes('Network error')) {
          setCategories(fallbackCategories);
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Fallback brands data
const fallbackBrands = [
  'Audi',
  'BMW',
  'Mercedes-Benz',
  'Volkswagen',
  'Toyota',
  'Honda',
  'Ford',
  'Chevrolet',
  'Nissan',
  'Hyundai',
  'Kia',
  'Mazda',
  'Subaru',
  'Lexus',
  'Infiniti',
  'Acura',
  'Buick',
  'Cadillac',
  'Chrysler',
  'Dodge',
  'Jeep',
  'Lincoln',
  'Mitsubishi',
  'Pontiac',
  'Saturn',
  'Scion',
  'Suzuki',
  'Volvo'
];

export const useCarBrands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await carService.getBrands();
        setBrands(data);
      } catch (err) {
        console.error('Failed to fetch brands:', err);
        // Use fallback data for rate limit or network issues
        if (err.message.includes('Rate limit') || err.message.includes('Network error')) {
          setBrands(fallbackBrands);
        } else {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  return {
    brands,
    loading,
    error,
  };
}; 