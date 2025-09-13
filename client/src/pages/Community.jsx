import React, { useEffect, useState } from 'react'
import { dummyPublishedImages } from '../assets/assets';
import Loading from './Loading';

const Community = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchImages = async () => {
    setImages(dummyPublishedImages)
    setLoading(false)
  }

  useEffect(() => {
    fetchImages()
  }, [])

  if (loading) return <Loading />

  return (
    <div className="p-4 pt-16 md:p-8 xl:px-16 2xl:px-32 w-full mx-auto h-full overflow-y-auto min-h-screen">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800 dark:text-purple-100 text-center tracking-tight">
        Community Images
      </h2>
      {images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
          {images.map((item, index) => (
            <a
              key={index}
              target="_blank"
              rel="noopener noreferrer"
              href={item.imageUrl}
              className="relative group rounded-xl overflow-hidden border border-gray-200 dark:border-purple-700 shadow-md hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-purple-950"
            >
              <img
                src={item.imageUrl}
                alt={`Community image by ${item.userName}`}
                className="w-full h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="w-full text-sm md:text-base font-medium text-white px-4 py-3 bg-black/40 rounded-t-xl">
                  Created by <span className="font-semibold">{item.userName}</span>
                </p>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 dark:text-purple-200 mt-16 text-lg">
          No images available
        </p>
      )}
    </div>
  )
}

export default Community