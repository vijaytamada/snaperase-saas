import React from 'react'
import { plans } from '../assets/assets'
import { useAuth, useClerk } from '@clerk/clerk-react'
import { placeOrder } from '../service/OrderService';
import { useAppContext } from '../context/AppContext';

const Pricing = () => {

  const { loadUserCredits, backendUrl } = useAppContext();
  const { isSignedIn, getToken } = useAuth();
  const { openSignIn } = useClerk();


  const handleOrder = (planId) => {
    if (!isSignedIn) {
      openSignIn();
      return;
    }

    placeOrder({
      planId,
      getToken,
      onSuccess: () => {
        loadUserCredits();
      },
      backendUrl
    });
  }

  return (
    <section className="px-6 py-16 md:px-20 bg-gray-50" id='pricing'>
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
        Choose Your Plan
      </h2>
      <p className="text-center text-gray-500 mb-12 text-lg">
        Flexible pricing for everyone. Pick the package that fits your needs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`flex flex-col items-center rounded-2xl shadow-lg border transition-all duration-200 px-8 py-10 ${plan.popular
              ? 'bg-cyan-50 border-cyan-400'
              : 'bg-white border-gray-200'
              }`}
          >
            {plan.popular && (
              <span className="mb-3 px-4 py-1 rounded-full bg-cyan-500 text-white text-xs font-semibold uppercase tracking-wide">
                Popular
              </span>
            )}
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">{plan.name + " Package"}</h3>
            <div className="text-4xl font-bold text-cyan-600 mb-2">₹{plan.price}</div>
            <div className="text-md text-gray-700 mb-4">{plan.credits}</div>
            <p className="text-gray-500 mb-6 text-center">{plan.description}</p>
            <button onClick={() => handleOrder(plan.id)} className="mt-auto px-6 py-2 rounded-lg bg-cyan-600 text-white font-semibold hover:bg-cyan-700 transition">
              Purchase
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pricing