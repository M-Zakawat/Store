import React from 'react';

export default function Contact(){
  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <form className="flex flex-col gap-3">
        <input className="border p-2 rounded" placeholder="Name" required />
        <input className="border p-2 rounded" placeholder="Email" type="email" required />
        <input className="border p-2 rounded" placeholder="Contact Number" required />
        <textarea className="border p-2 rounded" placeholder="Message" rows="4" required></textarea>
        <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded">Submit</button>
      </form>
    </div>
  );
}

