'use client';
import { useEffect, useState } from 'react';
import { GetServerSideProps } from 'next';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';

export default function Home() {
  const searchParams = useSearchParams();
  const avatar = searchParams.get('avatar') || 'https://placehold.co/600x400';

  const [user, setUser] = useState('Guest');

  useEffect(() => {
    const storedUser = localStorage.getItem('userName');
    if (storedUser) {
      setUser(storedUser);
    } else {
      const queryUser = searchParams.get('user');
      if (queryUser) setUser(queryUser);
    }
  }, [searchParams]);

  return (
    <main className="flex flex-col min-h-screen bg-gray-100">
      <div className="flex flex-col items-center justify-center flex-grow">
        <div className="bg-white p-20 rounded-2xl shadow-xl text-center">
          <Image
            src={avatar}
            alt="User Avatar"
            width={200}
            height={200}
            className="rounded-full mx-auto mb-6 border-4 border-gray-300 shadow-md object-cover"
          />
        </div>
        <h1 className="text-4xl mt-10 font-semibold text-gray-800">
          Hello {user} 👋
        </h1>
      </div>
    </main>
  );
}
