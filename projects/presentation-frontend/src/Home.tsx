// src/components/Home.tsx
import { useWallet } from '@txnlab/use-wallet-react'
import React, { useEffect, useState } from 'react'
import AppCalls from './components/AppCalls'
import ConnectWallet from './components/ConnectWallet'
import Transact from './components/Transact'

interface HomeProps {}

const Home: React.FC<HomeProps> = () => {
  const [openWalletModal, setOpenWalletModal] = useState<boolean>(false)
  const [openDemoModal, setOpenDemoModal] = useState<boolean>(false)
  const [appCallsDemoModal, setAppCallsDemoModal] = useState<boolean>(false)
  const [showTicket, setShowTicket] = useState<boolean>(false)
  const [purchasedItem, setPurchasedItem] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'menu' | 'transactions'>('menu')
  const [tickerPosition, setTickerPosition] = useState<number>(0)

  const { activeAddress } = useWallet()

  // Animate the ticker
  useEffect(() => {
    const tickerWidth = 1200 // Approximate width of ticker content
    const animationDuration = 20000 // 20 seconds for full cycle

    const animate = () => {
      setTickerPosition(prev => {
        if (prev <= -tickerWidth) return 0
        return prev - 1
      })
    }

    const interval = setInterval(animate, animationDuration / tickerWidth)
    return () => clearInterval(interval)
  }, [])

  const toggleWalletModal = () => setOpenWalletModal(!openWalletModal)
  const toggleDemoModal = () => setOpenDemoModal(!openDemoModal)
  const toggleAppCallsModal = () => setAppCallsDemoModal(!appCallsDemoModal)
  const handleClaimTicket = () => setShowTicket(true)

  const handlePurchase = (itemName: string) => {
    setPurchasedItem(itemName)
    setActiveTab('transactions')
    toggleDemoModal()
  }

  const handleCompletePurchase = () => {
    setActiveTab('menu')
    setShowTicket(true)
  }

  const menuItems = [
    // Coffee Drinks
    {
      name: 'Caramel Macchiato',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&auto=format&fit=crop&q=80',
      category: 'Coffee',
      description: 'Espresso with steamed milk and caramel'
    },
    {
      name: 'Vanilla Cold Brew',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=800&auto=format&fit=crop&q=80',
      category: 'Coffee',
      description: 'Smooth cold brew with vanilla syrup'
    },
    {
      name: 'Hazelnut Latte',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1568649929103-28ffbefaca1e?w=800&auto=format&fit=crop&q=80',
      category: 'Coffee',
      description: 'Rich espresso with hazelnut flavor'
    },
    // Ice Cream
    {
      name: 'Vanilla Ice Cream',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&auto=format&fit=crop&q=80',
      category: 'Ice Cream',
      description: 'Classic vanilla bean ice cream'
    },
    {
      name: 'Chocolate Sundae',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800&auto=format&fit=crop&q=80',
      category: 'Ice Cream',
      description: 'Chocolate ice cream with toppings'
    },
    {
      name: 'Strawberry Sorbet',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800&auto=format&fit=crop&q=80',
      category: 'Ice Cream',
      description: 'Refreshing strawberry sorbet'
    },
    // Bakery
    {
      name: 'Butter Croissant',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80',
      category: 'Bakery',
      description: 'Flaky French-style croissant'
    },
    {
      name: 'Blueberry Muffin',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&auto=format&fit=crop&q=80',
      category: 'Bakery',
      description: 'Moist muffin with blueberries'
    },
    {
      name: 'Chocolate Cookie',
      price: '1 ALGO',
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&auto=format&fit=crop&q=80',
      category: 'Bakery',
      description: 'Classic chocolate chip cookie'
    }
  ]

  const discountOffers = [
    "🔥 Payment address : PSJSHLQPNP6OV7P7LGQ7SAHGQA4RKUS7MYXXTVU7OL5R4Q6Z2EUWH65SLI 🔥",
    "🎉 NFT Holders get 20% discount on all items! 🎉",
    "💎 Weekend Special: All coffee just 0.8 ALGO! 💎",
    "🌟 New Customer Offer: First item FREE with wallet connection! 🌟",
    "🍂 Autumn Special: Free cookie with any coffee purchase! 🍂"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-100 to-yellow-50 font-sans">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-amber-700 to-amber-600 text-white shadow-lg px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-wide flex items-center">
          <span className="mr-2">☕</span> Autumn Brew
        </div>
        <ul className="flex gap-6 text-lg font-medium">
          <li className="hover:text-amber-200 cursor-pointer transition">About</li>
          <li className="hover:text-amber-200 cursor-pointer transition">Rewards</li>
          <li className="hover:text-amber-200 cursor-pointer transition">Membership</li>
          <li
            className={`hover:text-amber-200 cursor-pointer transition ${activeTab === 'menu' ? 'text-amber-200 underline decoration-2' : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            Menu
          </li>
          <li>
            <button
              className="bg-white text-amber-800 font-semibold px-4 py-1 rounded-md hover:bg-amber-100 transition shadow-sm"
              onClick={toggleWalletModal}
            >
              {activeAddress ? 'My Account' : 'Connect Wallet'}
            </button>
          </li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="text-center py-16 px-4 relative bg-gradient-to-b from-amber-100 to-transparent">
        <h1 className="text-5xl font-extrabold text-amber-800 drop-shadow-sm">Welcome to Autumn Brew 🍂</h1>
        <p className="mt-6 text-lg text-amber-900 max-w-2xl mx-auto">
          Enjoy premium coffee, delicious desserts and exclusive NFT memberships — all for just 1 ALGO each!
        </p>

        {activeAddress && (
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <button
              onClick={toggleDemoModal}
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg hover:from-orange-600 hover:to-orange-700 transition shadow-md"
            >
              Transactions Demo
            </button>
            <button
              onClick={toggleAppCallsModal}
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-2 rounded-lg hover:from-amber-600 hover:to-amber-700 transition shadow-md"
            >
              Contract Interactions
            </button>
            <button
              onClick={handleClaimTicket}
              className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition shadow-md"
            >
              Get Free Treat 🎟️
            </button>
          </div>
        )}
      </section>

      {/* Discount Ticker */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 py-3 overflow-hidden">
        <div
          className="flex whitespace-nowrap text-white font-bold text-lg"
          style={{ transform: `translateX(${tickerPosition}px)` }}
        >
          {[...discountOffers, ...discountOffers].map((offer, index) => (
            <div key={index} className="inline-flex items-center mx-8">
              <span className="animate-pulse">✨</span>
              <span className="mx-4">{offer}</span>
              <span className="animate-pulse">✨</span>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      {activeTab === 'menu' && (
        <section className="py-12 px-6 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-amber-800 mb-8 drop-shadow-sm">Our Menu</h2>

          {/* Category: Coffee */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-amber-700 mb-6 pb-2 border-b-2 border-amber-200 flex items-center">
              <span className="mr-2">☕</span> Coffee Drinks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.filter(item => item.category === 'Coffee').map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-0 right-0 bg-amber-600 text-white text-xs px-2 py-1 rounded-bl-lg">
                      {item.price}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-xl font-bold text-amber-900 group-hover:text-amber-700 transition">{item.name}</h4>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                    <button
                      onClick={() => handlePurchase(item.name)}
                      className="mt-4 w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-4 py-2 rounded-lg transition shadow-md"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category: Ice Cream */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-amber-700 mb-6 pb-2 border-b-2 border-amber-200 flex items-center">
              <span className="mr-2">🍦</span> Ice Cream
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.filter(item => item.category === 'Ice Cream').map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-0 right-0 bg-amber-600 text-white text-xs px-2 py-1 rounded-bl-lg">
                      {item.price}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-xl font-bold text-amber-900 group-hover:text-amber-700 transition">{item.name}</h4>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                    <button
                      onClick={() => handlePurchase(item.name)}
                      className="mt-4 w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-4 py-2 rounded-lg transition shadow-md"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category: Bakery */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-amber-700 mb-6 pb-2 border-b-2 border-amber-200 flex items-center">
              <span className="mr-2">🥐</span> Bakery
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.filter(item => item.category === 'Bakery').map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-0 right-0 bg-amber-600 text-white text-xs px-2 py-1 rounded-bl-lg">
                      {item.price}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-xl font-bold text-amber-900 group-hover:text-amber-700 transition">{item.name}</h4>
                    <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                    <button
                      onClick={() => handlePurchase(item.name)}
                      className="mt-4 w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-4 py-2 rounded-lg transition shadow-md"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Purchase Ticket Modal */}
      {showTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-white to-amber-50 rounded-xl p-6 max-w-md w-full animate-fade-in-up shadow-2xl border-2 border-amber-200">
            <div className="text-center">
              <div className="text-4xl mb-4">🎫</div>
              <h2 className="text-2xl font-bold text-green-700 mb-2">
                {purchasedItem ? 'Purchase Complete!' : 'Free Treat Claimed!'}
              </h2>

              {purchasedItem ? (
                <>
                  <p className="text-lg mb-4">You've successfully purchased:</p>
                  <p className="text-xl font-bold text-amber-800 mb-6">{purchasedItem}</p>
                </>
              ) : (
                <p className="text-lg mb-4">Enjoy your free treat at our cafe!</p>
              )}

              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-dashed border-amber-300 rounded-lg p-4 mb-6">
                <p className="font-semibold text-amber-800">Show this ticket at our cafe:</p>
                <p className="text-sm mt-2 text-amber-700">Ticket ID: #{Math.floor(Math.random() * 999999)}</p>
                <p className="text-sm text-amber-700">Date: {new Date().toLocaleDateString()}</p>
              </div>

              <button
                onClick={() => setShowTicket(false)}
                className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-6 py-2 rounded-lg hover:from-amber-700 hover:to-amber-800 transition w-full shadow-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Membership Section */}
      <section className="bg-gradient-to-r from-amber-100 to-orange-100 py-12 px-6 text-center border-t-2 border-b-2 border-amber-200">
        <h2 className="text-3xl font-bold text-amber-800 mb-4 drop-shadow-sm">Limited Edition NFT Memberships</h2>
        <p className="text-amber-900 max-w-2xl mx-auto mb-6">
          Own a piece of Autumn Brew with our seasonal NFT cards. Members get 10% discounts,
          free birthday treats, and exclusive menu items.
        </p>
        <a
          href="https://github.com/algorandfoundation/algokit-cli"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-amber-700 to-amber-600 text-white px-5 py-2 rounded-lg font-semibold hover:from-amber-800 hover:to-amber-700 transition inline-block shadow-md"
        >
          Learn More
        </a>
      </section>

      {/* Modals */}
      <ConnectWallet openModal={openWalletModal} closeModal={toggleWalletModal} />
      <Transact
        openModal={openDemoModal}
        setModalState={setOpenDemoModal}
        onComplete={handleCompletePurchase}
        purchasedItem={purchasedItem}
      />
      <AppCalls openModal={appCallsDemoModal} setModalState={setAppCallsDemoModal} />

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-700 to-amber-600 text-white text-center py-6 mt-16 shadow-lg">
        © {new Date().getFullYear()} Autumn Brew. All rights reserved.
      </footer>

      {/* Tailwind Animations */}
      <style>
        {`
          @keyframes fade-in-up {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.5s ease-out;
          }
        `}
      </style>
    </div>
  )
}

export default Home
