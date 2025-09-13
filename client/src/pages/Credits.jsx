import React, { useEffect, useState } from 'react'
import { dummyPlans } from '../assets/assets';
import Loading from './Loading';

const Credits = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPlans = async () => {
    setPlans(dummyPlans);
    setLoading(false)
  }

  useEffect(() => {
    fetchPlans()
  }, [])

  if (loading) return <Loading />

  return (
    <div className="max-w-7xl min-h-screen mx-auto px-4 sm:px-6 lg:px-8 py-12 ">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white tracking-tight">
        Credit Plans
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className={`relative flex flex-col border rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 bg-white dark:bg-purple-950 ${
              plan._id === "pro"
                ? "ring-2 ring-purple-500 scale-105 z-10"
                : "border-gray-200 dark:border-purple-700"
            }`}
          >
            {plan._id === "pro" && (
              <span className="absolute top-4 right-4 bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                Most Popular
              </span>
            )}
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2 text-center">
                {plan.name}
              </h3>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-300 mb-4 text-center">
                ${plan.price}
                <span className="block text-base font-normal text-gray-600 dark:text-purple-200 mt-1">
                  / {plan.credits} credits
                </span>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-purple-200 space-y-1 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
            <button
              aria-label={`Buy ${plan.name} plan`}
              className="mt-auto bg-gradient-to-r from-purple-600  hover:from-purple-700  active:from-purple-800  text-white font-semibold py-2 rounded-lg shadow transition-colors w-full"
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Credits