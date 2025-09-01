import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      {/* Header Section */}
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
        <p className='text-gray-600 text-base max-w-2xl mx-auto mt-4'>
          Discover the story behind Clickwell and our commitment to exceptional online shopping experiences
        </p>
      </div>

      {/* Main Content Section */}
      <div className='my-16 flex flex-col md:flex-row gap-16 items-center'>
        <div className='w-full md:w-1/2'>
          <img 
            className='w-full rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300' 
            src={assets.about_img} 
            alt="About Clickwell" 
          />
        </div>
        <div className='flex flex-col justify-center gap-8 md:w-1/2 text-gray-600'>
          <div>
            <h3 className='text-xl font-semibold text-gray-800 mb-3'>Our Journey</h3>
            <p className='leading-relaxed'>
              Clickwell was founded with a vision to revolutionize online shopping in India. Starting as a digital marketplace focused on delivering quality products directly to customers' doorsteps, we have evolved into a comprehensive e-commerce platform serving millions of satisfied customers across the nation.
            </p>
          </div>
          
          <div>
            <h3 className='text-xl font-semibold text-gray-800 mb-3'>Our Commitment</h3>
            <p className='leading-relaxed'>
              We believe that exceptional shopping experiences are built on trust, quality, and convenience. From carefully curated product selections to seamless delivery services, every aspect of our platform is designed with our customers' satisfaction in mind. Our dedicated team works tirelessly to ensure that each purchase exceeds expectations.
            </p>
          </div>
          
          <div>
            <h3 className='text-xl font-semibold text-gray-800 mb-3'>Looking Forward</h3>
            <p className='leading-relaxed'>
              As we continue to grow, our focus remains on innovation and customer-centricity. We are constantly expanding our product range, improving our technology infrastructure, and enhancing our services to provide an unparalleled shopping experience for the modern consumer.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Statement */}
      <div className='bg-slate-800 text-white py-16 px-8 rounded-xl my-16'>
        <div className='max-w-4xl mx-auto text-center'>
          <h2 className='text-3xl font-bold text-white mb-6'>Our Mission</h2>
          <p className='text-lg text-gray-200 leading-relaxed'>
            To empower customers with choice, convenience, and confidence while building a sustainable ecosystem that benefits consumers, sellers, and communities across India. We strive to make quality products accessible to everyone through innovative technology and exceptional service.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className='my-16'>
        <div className='text-xl text-center mb-12'>
          <Title text1={'OUR'} text2={'VALUES'} />
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-blue-200'>
            <div className='w-12 h-12 bg-blue-200 rounded-lg flex items-center justify-center mb-4'>
              <img src={assets.quality_icon} className='w-8 h-8' alt="Quality" />
            </div>
            <h3 className='text-xl font-semibold text-gray-800 mb-3'>Quality Assurance</h3>
            <p className='text-gray-700 leading-relaxed'>
              Every product in our catalog undergoes rigorous quality checks. We partner with trusted brands and verified sellers to ensure that our customers receive only authentic, high-quality products that meet our stringent standards.
            </p>
          </div>

          <div className='bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-green-200'>
            <div className='w-12 h-12 bg-green-200 rounded-lg flex items-center justify-center mb-4'>
              <img src={assets.exchange_icon} className='w-8 h-8' alt="Innovation" />
            </div>
            <h3 className='text-xl font-semibold text-gray-800 mb-3'>Innovation & Speed</h3>
            <p className='text-gray-700 leading-relaxed'>
              We leverage cutting-edge technology to provide fast, reliable service. Our user-friendly platform, efficient logistics network, and innovative features are designed to make shopping effortless and enjoyable for every customer.
            </p>
          </div>

          <div className='bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-purple-200'>
            <div className='w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center mb-4'>
              <img src={assets.support_img} className='w-8 h-8' alt="Support" />
            </div>
            <h3 className='text-xl font-semibold text-gray-800 mb-3'>Customer Excellence</h3>
            <p className='text-gray-700 leading-relaxed'>
              Our dedicated customer support team is available around the clock to assist with any queries or concerns. We believe that exceptional customer service is the foundation of long-term relationships and business success.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className='bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16 px-8 rounded-xl my-16'>
        <div className='text-xl text-center mb-12'>
          <div className='inline-flex gap-2 items-center mb-3'>
            <p className='text-white'>BY <span className='text-white font-medium'>THE NUMBERS</span></p>
            <p className='w-8 sm:w-12 h-[1px] sm:h-[2px] bg-white'></p>
          </div>
        </div>
        
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto'>
          <div className='text-center'>
            <div className='text-3xl font-bold text-yellow-300 mb-2'>10M+</div>
            <div className='text-gray-200'>Happy Customers</div>
          </div>
          <div className='text-center'>
            <div className='text-3xl font-bold text-green-300 mb-2'>50K+</div>
            <div className='text-gray-200'>Products Available</div>
          </div>
          <div className='text-center'>
            <div className='text-3xl font-bold text-pink-300 mb-2'>500+</div>
            <div className='text-gray-200'>Cities Served</div>
          </div>
          <div className='text-center'>
            <div className='text-3xl font-bold text-orange-300 mb-2'>99.5%</div>
            <div className='text-gray-200'>Customer Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className='my-16'>
        <div className='text-xl text-center mb-12'>
          <Title text1={'OUR'} text2={'LEADERSHIP'} />
        </div>

        <div className='max-w-4xl mx-auto'>
          <p className='text-center text-gray-600 leading-relaxed mb-8'>
            Behind Clickwell's success is a passionate team of industry experts, technology innovators, and customer service professionals. Our leadership brings together decades of experience in e-commerce, technology, and retail to drive our mission forward.
          </p>
          
          <div className='bg-gradient-to-r from-gray-800 to-slate-700 text-white p-8 rounded-lg'>
            <h3 className='text-lg font-semibold text-white mb-4'>Our Commitment to Excellence</h3>
            <p className='text-gray-200 leading-relaxed'>
              We are committed to maintaining the highest standards of business ethics, environmental responsibility, and social impact. Our team continuously works to improve our operations, reduce our carbon footprint, and contribute positively to the communities we serve.
            </p>
          </div>
        </div>
      </div>



      <NewsletterBox />
    </div>
  )
}

export default About