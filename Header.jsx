import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Header(){
  return (
    <header className="theme-bw shadow-md sticky top-0 z-50 bg-black text-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold">M.Z</div>
          <h1 className="text-xl font-semibold">Zakawat-Store</h1>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={({isActive})=> isActive? 'text-yellow-300': 'text-white hover:text-gray-300'}>Home</NavLink>
          <NavLink to="/shop" className={({isActive})=> isActive? 'text-yellow-300': 'text-white hover:text-gray-300'}>Shop</NavLink>
          <NavLink to="/about" className={({isActive})=> isActive? 'text-yellow-300': 'text-white hover:text-gray-300'}>About</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive? 'text-yellow-300': 'text-white hover:text-gray-300'}>Contact</NavLink>
        </nav>

        <div className="hidden md:block">
          <button className="btn-bw px-3 py-2 rounded">Cart 🛒</button>
          <button className="btn-bw px-3 py-2 rounded ml-2">Search 🔍︎ </button>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}

function MobileMenu(){
  const [open,setOpen] = React.useState(false);
  return (
    <div className="md:hidden">
      <button onClick={()=> setOpen(p=>!p)} className="mx-2 px-3 py-2 rounded btn-bw">Menu</button>
      {open && (
        <div className="absolute right-4 mt-2 w-44 bg-white text-black rounded shadow p-2">
          <NavLink to="/" onClick={()=>setOpen(false)} className="block py-1">Home</NavLink>
          <NavLink to="/shop" onClick={()=>setOpen(false)} className="block py-1">Shop</NavLink>
          <NavLink to="/about" onClick={()=>setOpen(false)} className="block py-1">About</NavLink>
          <NavLink to="/contact" onClick={()=>setOpen(false)} className="block py-1">Contact</NavLink>
        </div>
      )}
    </div>
  );
}
