import Footer from "../components/Footer";
import HeroPages from "../components/HeroPages";
import { Link } from "react-router-dom";
import { useCarData, useCarCategories, useCarBrands } from "../hooks/useCarData";
import { useState, useMemo } from "react";

// Fallback static car data
const fallbackCars = [
  {
    _id: '1',
    name: 'Audi A1 S-Line',
    brand: 'Audi',
    category: 'Hatchback',
    price: 8000,
    doors: 4,
    transmission: 'Manual',
    fuelType: 'Gasoline',
    image: '/src/images/cars-big/audi-box.png'
  },
  {
    _id: '2',
    name: 'VW Golf 6',
    brand: 'Volkswagen',
    category: 'Hatchback',
    price: 4000,
    doors: 4,
    transmission: 'Manual',
    fuelType: 'Gasoline',
    image: '/src/images/cars-big/golf6-box.png'
  },
  {
    _id: '3',
    name: 'Toyota Camry',
    brand: 'Toyota',
    category: 'Sedan',
    price: 6000,
    doors: 4,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    image: '/src/images/cars-big/toyota-box.png'
  },
  {
    _id: '4',
    name: 'BMW 320 ModernLine',
    brand: 'BMW',
    category: 'Sedan',
    price: 5500,
    doors: 4,
    transmission: 'Manual',
    fuelType: 'Diesel',
    image: '/src/images/cars-big/bmw-box.png'
  },
  {
    _id: '5',
    name: 'Mercedes-Benz GLK',
    brand: 'Mercedes',
    category: 'SUV',
    price: 7500,
    doors: 4,
    transmission: 'Manual',
    fuelType: 'Diesel',
    image: '/src/images/cars-big/benz-box.png'
  },
  {
    _id: '6',
    name: 'VW Passat CC',
    brand: 'Volkswagen',
    category: 'Sedan',
    price: 3500,
    doors: 4,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    image: '/src/images/cars-big/passat-box.png'
  }
];

function Models() {
  const { cars: apiCars, loading, error } = useCarData();
  const { categories } = useCarCategories();
  const { brands } = useCarBrands();
  
  // Filter states
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');
  
  // Use API cars if available, otherwise use fallback data
  const cars = apiCars && apiCars.length > 0 ? apiCars : fallbackCars;
  
  // Filter cars based on selected filters
  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      const brandMatch = !selectedBrand || car.brand === selectedBrand;
      const categoryMatch = !selectedCategory || car.category === selectedCategory;
      const priceMatch = !priceRange || (() => {
        const price = car.price;
        switch (priceRange) {
          case '0-30': return price <= 30;
          case '31-50': return price > 30 && price <= 50;
          case '51-100': return price > 50 && price <= 100;
          case '100+': return price > 100;
          default: return true;
        }
      })();
      
      return brandMatch && categoryMatch && priceMatch;
    });
  }, [cars, selectedBrand, selectedCategory, priceRange]);

  // Fallback images for cars
  const getCarImage = (carName) => {
    const imageMap = {
      'Audi A1 S-Line': '/src/images/cars-big/audi-box.png',
      'VW Golf 6': '/src/images/cars-big/golf6-box.png',
      'Toyota Camry': '/src/images/cars-big/toyota-box.png',
      'BMW 320 ModernLine': '/src/images/cars-big/bmw-box.png',
      'Mercedes-Benz GLK': '/src/images/cars-big/benz-box.png',
      'VW Passat CC': '/src/images/cars-big/passat-box.png',
    };
    return imageMap[carName] || '/src/images/cars-big/carforbox.jpg';
  };

  // Show loading only if we're actually loading from API and have no fallback data
  if (loading && (!apiCars || apiCars.length === 0)) {
    return (
      <>
        <section className="models-section">
          <HeroPages name="Vehicle Models" />
          <div className="container">
            <div className="models-div">
              <div style={{ textAlign: 'center', padding: '50px' }}>
                <h3>Loading cars...</h3>
              </div>
            </div>
          </div>
          <Footer />
        </section>
      </>
    );
  }

  // Show error only if we have no cars at all
  if (error && (!apiCars || apiCars.length === 0)) {
    return (
      <>
        <section className="models-section">
          <HeroPages name="Vehicle Models" />
          <div className="container">
            <div className="models-div">
              <div style={{ textAlign: 'center', padding: '50px' }}>
                <h3>Error loading cars: {error}</h3>
                <p>Showing fallback data instead.</p>
              </div>
            </div>
          </div>
          <Footer />
        </section>
      </>
    );
  }

  return (
    <>
      <section className="models-section">
        <HeroPages name="Vehicle Models" />
        <div className="container">
          {/* Filter Section */}
          <div className="models-filters" style={{
            marginBottom: '2rem',
            padding: '1.5rem',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #e9ecef'
          }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>Filter Cars</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              alignItems: 'end'
            }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                  Brand
                </label>
                <select 
                  value={selectedBrand} 
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="">All Brands</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                  Category
                </label>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                  Price Range
                </label>
                <select 
                  value={priceRange} 
                  onChange={(e) => setPriceRange(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="">All Prices</option>
                  <option value="0-30">Rs3500 - Rs4000/day</option>
                  <option value="31-50">Rs4000 - RS5500/day</option>
                  <option value="51-100">Rs 5000 - Rs7000/day</option>
                  <option value="100+">Rs7000+/day</option>
                </select>
              </div>
              
              <div>
                <button 
                  onClick={() => {
                    setSelectedBrand('');
                    setSelectedCategory('');
                    setPriceRange('');
                  }}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#ff4d30',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  Clear Filters
                </button>
              </div>
            </div>
            
            <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
              Showing {filteredCars.length} of {cars.length} cars
            </div>
          </div>
          
          <div className="models-div">
            {filteredCars.map((car) => (
              <div key={car._id} className="models-div__box">
                <div className="models-div__box__img">
                  <img src={getCarImage(car.name)} alt={car.name} />
                  <div className="models-div__box__descr">
                    <div className="models-div__box__descr__name-price">
                      <div className="models-div__box__descr__name-price__name">
                        <p>{car.name}</p>
                        <span>
                          {[...Array(5)].map((_, i) => (
                            <i key={i} className="fa-solid fa-star"></i>
                          ))}
                        </span>
                      </div>
                      <div className="models-div__box__descr__name-price__price">
                        <h4>Rs{car.price}</h4>
                        <p>per day</p>
                      </div>
                    </div>
                    <div className="models-div__box__descr__name-price__details">
                      <span>
                        <i className="fa-solid fa-car-side"></i> &nbsp; {car.brand}
                      </span>
                      <span style={{ textAlign: "right" }}>
                        {car.doors} &nbsp; <i className="fa-solid fa-car-side"></i>
                      </span>
                      <span>
                        <i className="fa-solid fa-car-side"></i> &nbsp; {car.transmission}
                      </span>
                      <span style={{ textAlign: "right" }}>
                        {car.fuelType} &nbsp; <i className="fa-solid fa-car-side"></i>
                      </span>
                    </div>
                    <div className="models-div__box__descr__name-price__btn">
                      <Link onClick={() => window.scrollTo(0, 0)} to="/">
                        Book Ride
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="book-banner">
          <div className="book-banner__overlay"></div>
          <div className="container">
            <div className="text-content">
              <h2>Book a car by getting in touch with us</h2>
              <span>
                <i className="fa-solid fa-phone"></i>
                <h3>+977-9854027829</h3>
              </span>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}

export default Models;
