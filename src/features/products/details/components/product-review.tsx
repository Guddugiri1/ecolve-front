"use client";
import SectionTitle from '@/components/global/SectionTitle';
import { useState } from 'react';
import { FaStar, FaSearch, FaThumbsUp, FaThumbsDown } from 'react-icons/fa';

export default function Reviews() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');

  const reviews = [
    {
      name: 'Thomas C.',
      date: 'Aug 22, 2023',
      country: '🇺🇸',
      rating: 5,
      text: "I am impressed with the Bagasse 10-inch plates! They are a fantastic eco-conscious option for serving meals. They are durable and held up wonderfully through the party.",
      helpful: 12,
      notHelpful: 0,
    },
    {
      name: 'Elle',
      date: 'Aug 12, 2023',
      country: '🇺🇸',
      rating: 5,
      text: "This was my first time purchasing plates from EcoSoul and I will definitely be purchasing again! I'm always looking for sustainable home alternatives and these plates are durable enough to uphold food for a while without getting soggy, and are microwave/fridge safe. Highly recommend!",
      helpful: 7,
      notHelpful: 1,
    },
    {
      name: 'Annie',
      date: 'Aug 11, 2023',
      country: '🇺🇸',
      rating: 4,
      text: "I like the plates, they are sturdy and eco-friendly, but I wish they came in more sizes.",
      helpful: 5,
      notHelpful: 2,
    },
  ];

  const ratingDistribution = [
    { stars: 5, count: 33 },
    { stars: 4, count: 11 },
    { stars: 3, count: 2 },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 },
  ];

  const totalReviews = reviews.length;
  const averageRating = 4.7;

  return (
    <div className="w-full max-w-7xl ">
      {/* <h2 className="text-2xl sm:text-7xl font-bold text-gray-800 mb-4">
        Why Our Customers Love Us
      </h2> */}
      <SectionTitle title='Why Our Customers Love Us' className='text-start'/>

      {/* Overall Rating and Distribution */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <span className="text-4xl sm:text-5xl font-bold text-gray-800 mr-2">
            {averageRating}
          </span>
          <div className="flex text-orange-500">
            {[...Array(5)].map((_, idx) => (
              <FaStar key={idx} className="w-6 h-6 sm:w-8 sm:h-8" />
            ))}
          </div>
          <span className="ml-2 text-gray-600 text-sm sm:text-base">
            {totalReviews} reviews
          </span>
        </div>
        <div className="w-full sm:w-1/2">
          {ratingDistribution.map((rating) => (
            <div key={rating.stars} className="flex items-center mb-2">
              <span className="w-8 text-gray-700 text-sm sm:text-base">
                {rating.stars}
              </span>
              <FaStar className="w-4 h-4 text-orange-500 mr-2" />
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-secondary h-2.5 rounded-full"
                  style={{
                    width: `${
                      (rating.count / Math.max(...ratingDistribution.map((r) => r.count))) * 100
                    }%`,
                  }}
                ></div>
              </div>
              <span className="ml-2 text-gray-600 text-sm sm:text-base">
                {rating.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Search and Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="relative w-full sm:w-1/2 mb-4 sm:mb-0">
          <input
            type="text"
            placeholder="Search for reviews"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-secondary"
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
        <div className="flex items-center">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded-lg py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-secondary"
          >
            <option value="date">Sort by date</option>
            <option value="rating">Sort by rating</option>
          </select>
          <button className="ml-4 bg-accent text-white font-semibold py-2 px-4 rounded-lg hover:bg-primary transition-colors">
            Write a Review
          </button>
        </div>
      </div>

      {/* Review Cards */}
      <div className="space-y-6">
        {reviews.map((review, idx) => (
          <div key={idx} className="border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                <div>
                  <p className="text-gray-800 font-semibold">{review.name}</p>
                  <p className="text-gray-600 text-sm">
                    {review.date} {review.country}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-gray-600 text-sm mr-2">
                  Rating: {review.rating}/5
                </span>
                <div className="flex text-orange-500">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating ? 'text-orange-500' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-700 mb-3">{review.text}</p>
            <div className="flex items-center text-gray-600 text-sm">
              <span className="mr-4">Was this helpful?</span>
              <button className="flex items-center mr-4 hover:text-secondary">
                <FaThumbsUp className="w-4 h-4 mr-1" />
                {review.helpful}
              </button>
              <button className="flex items-center hover:text-red-600">
                <FaThumbsDown className="w-4 h-4 mr-1" />
                {review.notHelpful}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}