"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo } from 'react';

const Headers = () => {

     const pathname = usePathname();

  const linkClass = (path: string) =>
    pathname === path
      ? 'text-white border-b-2 border-white'
      : 'text-gray-300 hover:text-white';

  return (
    <div className='bg-blue-500'>
      <div className='container flex gap-30 py-4 text-[20px] justify-center font-bold text-gray-300'>
    <Link href="/" className={linkClass("/")}>Home</Link>
      <Link href="/about" className={linkClass("/about")}>About</Link>
      <Link href="/contact" className={linkClass("/contact")}>Contact</Link>
      <Link href="/product" className={linkClass("/product")}>Product</Link>
      </div>
    </div>
  );
};

export default memo(Headers);