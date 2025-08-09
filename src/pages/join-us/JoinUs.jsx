import React, { useState } from 'react';
import DOMPurify from 'dompurify';
import './joinStyle.css';
import logo from './../../assets/logo/oya-logo.png';

const JoinUs = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    dob: '',
    phone: '',
    email: '',
    region: '',
    zone: '',
    woreda: '',
    kebele: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    const sanitizedValue = DOMPurify.sanitize(value);
    setFormData({ ...formData, [id]: sanitizedValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullname, dob, phone, email, region, zone, woreda, kebele } = formData;

    if (!fullname || !dob || !phone || !email || !region || !zone || !woreda || !kebele) {
      alert('Please fill in all fields.');
      return;
    }

    console.log('Form Data Submitted:', formData);
    // Add your form submission logic here
  };

  return (
    <div className='lg:py-20'>
      <div className="grid lg:grid-cols-2 md:grid-cols-1 justify-center align-center py-0 my-0">
        <div className="image-cont">
          <img src={logo} alt="" srcset="" />
        </div>
        <div className="lg:w-[600px] md:w-[540px] sm:w-[320px] md:p-0 md:px-0 h-[auto] rounded-3xl flex justify-center">
          <form onSubmit={handleSubmit} className='w-full flex flex-col justify-center bg-[#010d2e] shadow rounded px-8 py-6 pb-8 mb-4 mx-10'>
            <div className="my-20">
              <h1 className="text-[#f5f5f5] text-2xl font-bold">Join US</h1>
            </div>
            <div className="mb-4">
              <label className="block text-[#f5f5f5] text-sm font-bold mb-2" htmlFor="fullname">
                Fullname
              </label>
              <input className="shadow appearance-none border rounded lg:w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="fullname" type="text" placeholder="fullname" value={formData.fullname} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="block text-[#f5f5f5] text-sm font-bold mb-2" htmlFor="dob">
                Date of Birth
              </label>
              <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="dob" type="date" placeholder="Date of Birth" value={formData.dob} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="block text-[#f5f5f5] text-sm font-bold mb-2" htmlFor="phone">
                Phone
              </label>
              <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="phone" type="tel" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="block text-[#f5f5f5] text-sm font-bold mb-1" htmlFor="email">
                Email
              </label>
              <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="block text-[#f5f5f5] text-sm font-bold mb-2" htmlFor="region">
                Region/State
              </label>
              <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="region" type="text" placeholder="Region" value={formData.region} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="block text-[#f5f5f5] text-sm font-bold mb-2" htmlFor="zone">
                Zone /City
              </label>
              <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="zone" type="text" placeholder="Zone / City" value={formData.zone} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="block text-[#f5f5f5] text-sm font-bold mb-2" htmlFor="woreda">
                Woreda /Subcity
              </label>
              <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="woreda" type="text" placeholder="Woreda / Subcity" value={formData.woreda} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="block text-[#f5f5f5] text-sm font-bold mb-2" htmlFor="kebele">
                Kebele
              </label>
              <input className="shadow appearance-none border rounded w-20 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="kebele" type="text" placeholder="Kebele" value={formData.kebele} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <button className="bg-[#022ea7] hover:bg-[#021C63] text-[#f5f5f5] w-[20rem] font-bold py-2 px-3 rounded btn" type="submit">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JoinUs;