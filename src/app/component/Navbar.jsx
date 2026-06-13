'use client';

import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { Avatar, Button } from '@heroui/react';

const Navbar = () => {
  const { data } = authClient.useSession();
  const user = data?.user;

  console.log(user);

  const handleLogout = async () => {
    await authClient.signOut();
  };

  return (
    <header className="bg-white text-black shadow-sm border-b">
      <div className="navbar max-w-7xl mx-auto px-4">
        {/* Logo */}
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              ☰
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 w-56 rounded-2xl bg-white shadow-xl border border-gray-100 p-3 z-[100]"
            >
              <li>
                <Link href="/jobs">Browse Jobs</Link>
              </li>
              <li>
                <Link href="/companies">Companies</Link>
              </li>
              <li>
                <Link href="/pricing">Pricing</Link>
              </li>
              <li>
                <Link href="/pricing">Dashboard</Link>
              </li>
            </ul>
          </div>

          <Link
            href="/"
            className="text-2xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
          >
            HireLoop
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 font-medium">
            <li>
              <Link
                href="/jobs"
                className="hover:text-primary transition-colors"
              >
                Browse Jobs
              </Link>
            </li>

            <li>
              <Link
                href="/companies"
                className="hover:text-primary transition-colors"
              >
                Companies
              </Link>
            </li>

            <li>
              <Link
                href="/pricing"
                className="hover:text-primary transition-colors"
              >
                Pricing
              </Link>
            </li>
            <li>
                <Link href="/dashboard/recruiter">Dashboard</Link>
              </li>
          </ul>
        </div>

        {/* Right Side */}
        <div className="navbar-end">
          {!user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="btn btn-ghost rounded-full"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="btn btn-primary rounded-full px-6 shadow-lg hover:scale-105 transition-transform"
              >
                Get Started
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
               <Avatar size="sm">
                  <Avatar.Image
                    src={user?.image}
                    referrerPolicy="no-referrer"
                  />
                  <Avatar.Fallback>
                    {user?.name?.charAt(0)}
                  </Avatar.Fallback>
                </Avatar>

              <div className="hidden md:block text-right">
                <p className="text-gray-900 text-sm font-medium">
                  {user.name}
                </p>
                <p className="text-gray-500 text-xs">
                  Welcome Back
                </p>
              </div>

              <Button
                onPress={handleLogout}
                size="sm"
                className="bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;