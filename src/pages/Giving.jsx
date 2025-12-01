import { useState } from 'react';
import { FiDollarSign, FiCreditCard, FiSmartphone, FiHeart, FiCheck } from 'react-icons/fi';

const Giving = () => {
  const [selectedAmount, setSelectedAmount] = useState('');
  const [selectedType, setSelectedType] = useState('tithe');
  const [customAmount, setCustomAmount] = useState('');

  const givingTypes = [
    { id: 'tithe', label: 'Tithe', verse: 'Malachi 3:10', description: '10% of your income' },
    { id: 'offering', label: 'Offering', verse: '2 Corinthians 9:7', description: 'Freewill giving' },
    { id: 'missions', label: 'Missions', verse: 'Matthew 28:19-20', description: 'Supporting global outreach' },
    { id: 'building', label: 'Building Fund', verse: 'Haggai 1:8', description: 'Church facilities & expansion' }
  ];

  const quickAmounts = [100, 500, 1000, 2000, 5000];

  const paymentMethods = [
    { id: 'mpesa', label: 'M-Pesa', icon: '📱', description: 'Mobile Money' },
    { id: 'card', label: 'Credit/Debit Card', icon: '💳', description: 'Visa, MasterCard' },
    { id: 'bank', label: 'Bank Transfer', icon: '🏦', description: 'Direct Transfer' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log({
      amount: selectedAmount || customAmount,
      type: selectedType,
      customAmount
    });
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy-dark to-navy-light text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <FiDollarSign className="text-5xl mx-auto mb-6 text-gold" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Online Giving</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Partner with us in advancing God's kingdom through your faithful giving.
          </p>
        </div>
      </section>

      {/* Bible Verses */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                verse: '"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."',
                reference: '2 Corinthians 9:7'
              },
              {
                verse: '"Bring the whole tithe into the storehouse, that there may be food in my house. Test me in this," says the LORD Almighty, "and see if I will not throw open the floodgates of heaven and pour out so much blessing that there will not be room enough to store it."',
                reference: 'Malachi 3:10'
              },
              {
                verse: '"Honor the LORD with your wealth, with the firstfruits of all your crops; then your barns will be filled to overflowing, and your vats will brim over with new wine."',
                reference: 'Proverbs 3:9-10'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 card-hover animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="text-gray-700 italic mb-4">"{item.verse}"</p>
                <p className="text-gold font-semibold">{item.reference}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Giving Form */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              {/* Left Column - Giving Types */}
              <div className="md:w-1/3 bg-gray-50 p-8">
                <h2 className="text-2xl font-bold text-navy-dark mb-6">Giving Types</h2>
                <div className="space-y-4">
                  {givingTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`w-full text-left p-4 rounded-lg transition-colors ${
                        selectedType === type.id
                          ? 'bg-gold text-white'
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="font-bold text-lg">{type.label}</div>
                      <div className="text-sm mt-1">{type.description}</div>
                      <div className={`text-xs mt-2 ${
                        selectedType === type.id ? 'text-white/80' : 'text-gray-500'
                      }`}>
                        {type.verse}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column - Giving Form */}
              <div className="md:w-2/3 p-8">
                <h2 className="text-2xl font-bold text-navy-dark mb-6">Make a Donation</h2>
                
                <form onSubmit={handleSubmit}>
                  {/* Amount Selection */}
                  <div className="mb-8">
                    <label className="block text-gray-700 mb-4 font-medium">Select Amount (KES)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-4">
                      {quickAmounts.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount('');
                          }}
                          className={`py-3 rounded-lg transition-colors ${
                            selectedAmount === amount
                              ? 'bg-gold text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          KES {amount.toLocaleString()}
                        </button>
                      ))}
                    </div>
                    
                    <div className="relative">
                      <FiDollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount('');
                        }}
                        className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="mb-8">
                    <label className="block text-gray-700 mb-4 font-medium">Payment Method</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {paymentMethods.map((method) => (
                        <label
                          key={method.id}
                          className="flex items-center p-4 border rounded-lg cursor-pointer hover:border-gold transition-colors"
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            defaultChecked={method.id === 'mpesa'}
                            className="text-gold mr-3"
                          />
                          <div>
                            <div className="text-2xl mb-2">{method.icon}</div>
                            <div className="font-semibold text-navy-dark">{method.label}</div>
                            <div className="text-sm text-gray-600">{method.description}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* M-Pesa Instructions */}
                  <div className="bg-gold-light border border-gold rounded-lg p-6 mb-8">
                    <h3 className="font-bold text-navy-dark mb-3 flex items-center">
                      <FiSmartphone className="mr-2" />
                      M-Pesa Payment Instructions
                    </h3>
                    <ol className="list-decimal pl-5 space-y-2 text-gray-700">
                      <li>Go to <strong>Lipa na M-Pesa</strong> on your phone</li>
                      <li>Select <strong>Pay Bill</strong></li>
                      <li>Enter Business Number: <strong>123456</strong></li>
                      <li>Enter Account Number: <strong>HIGHWAYPAG</strong></li>
                      <li>Enter the amount</li>
                      <li>Enter your M-Pesa PIN and send</li>
                    </ol>
                    <div className="mt-4 p-3 bg-white rounded">
                      <div className="text-sm text-gray-600">Paybill Number:</div>
                      <div className="text-xl font-bold text-navy-dark">123456</div>
                    </div>
                  </div>

                  {/* Donor Information */}
                  <div className="mb-8">
                    <h3 className="font-bold text-navy-dark mb-4">Your Information (Optional)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Your information helps us send you a receipt and thank you note.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full btn-primary text-lg py-4 flex items-center justify-center"
                  >
                    <FiHeart className="mr-2" />
                    Give Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Giving Impact */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-dark mb-4">How Your Giving Makes a Difference</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Your generosity supports various ministries and outreach programs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                percentage: '40%',
                title: 'Ministry Operations',
                description: 'Supporting church programs and staff'
              },
              {
                percentage: '25%',
                title: 'Missions & Outreach',
                description: 'Local and global evangelism'
              },
              {
                percentage: '20%',
                title: 'Facility Maintenance',
                description: 'Building upkeep and utilities'
              },
              {
                percentage: '15%',
                title: 'Community Programs',
                description: 'Food banks, counseling, support'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 text-center card-hover"
              >
                <div className="text-3xl font-bold text-gold mb-2">{item.percentage}</div>
                <h3 className="font-bold text-navy-dark mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recurring Giving */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="bg-gradient-to-r from-gold-light to-gold/30 rounded-2xl p-8">
            <FiCheck className="text-4xl text-gold mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-navy-dark mb-4">Set Up Recurring Giving</h2>
            <p className="text-gray-700 mb-6">
              Make giving consistent and convenient with automatic monthly donations.
            </p>
            <button className="btn-secondary">
              Set Up Recurring Giving
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Giving;