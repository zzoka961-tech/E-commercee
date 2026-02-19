"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { CreatContext } from "@/Context/CreatContext";
import { useContext, useState } from "react";

export default function Navbar() {
  const { Numberofitem } = useContext(CreatContext)!;
  const { data: session } = useSession();

  function LogOut() {
    signOut({
      callbackUrl: "/login",
    });
  }

  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="w-[90%] max-w-7xl mx-auto flex items-center justify-between py-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center text-2xl font-bold text-blue-600">
          <i className="fa-solid fa-cart-shopping text-3xl mr-2"></i>
          FreshCart
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium items-center">
          <li className={pathname === "/" ? "border border-blue-600 p-2 rounded" : ""}>
            <Link href="/">Home</Link>
          </li>

          {session && (
            <li className={pathname === "/Cart" ? "border border-blue-600 p-2 rounded" : ""}>
              <Link href="/Cart">Cart</Link>
            </li>
          )}

          <li className={pathname === "/Products" ? "border border-blue-600 p-2 rounded" : ""}>
            <Link href="/Products">Products</Link>
          </li>

          <li className={pathname === "/Categories" ? "border border-blue-600 p-2 rounded" : ""}>
            <Link href="/Categories">Categories</Link>
          </li>

          <li className={pathname === "/Brands" ? "border border-blue-600 p-2 rounded" : ""}>
            <Link href="/Brands">Brands</Link>
          </li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          
          {/* Cart */}
          {session && (
            <Link href="/Cart">
              <div className="relative">
                <i className="fa-solid fa-cart-arrow-down text-2xl hover:text-blue-600"></i>
                {Numberofitem > 0 && (
                  <span className="absolute -top-3 -right-3 text-xs bg-red-600 text-white rounded-full px-2 py-0.5">
                    {Numberofitem}
                  </span>
                )}
              </div>
            </Link>
          )}

          <Link href="/saved">
            <i className="fa-solid text-3xl fa-heart hover:text-red-600 "></i>
          </Link>

          {/* Desktop Auth */}
          {!session ? (
            <div className="hidden md:flex gap-4 text-sm">
              <Link href="/register" className="hover:text-blue-600">
                Register
              </Link>
              <Link href="/login" className="hover:text-blue-600">
                Login
              </Link>
            </div>
          ) : (
            <>
              <Link
                href="/Changepassworduser"
                className="hidden md:block text-black px-3  rounded transition"
              >
                <i className="fa-solid fa-key text-2xl hover:text-blue-600"></i>
              </Link>

              <button
                onClick={LogOut}
                className="hidden md:block border border-blue-600 bg-blue-600 text-white hover:text-red-600 px-3 py-1 rounded hover:bg-blue-700"
              >
                Sign out
              </button>
            </>
          )}

          {/* Burger */}
          <i
            onClick={() => setOpen(!open)}
            className="fa-solid fa-bars md:hidden text-2xl cursor-pointer"
          ></i>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="bg-white border-t shadow">
          <ul className="flex flex-col gap-4 py-4 px-6 text-gray-700 font-medium">
            
            <li onClick={() => setOpen(false)}>
              <Link href="/">Home</Link>
            </li>

            <li onClick={() => setOpen(false)}>
              <Link href="/Products">Products</Link>
            </li>

            <li onClick={() => setOpen(false)}>
              <Link href="/Categories">Categories</Link>
            </li>

            <li onClick={() => setOpen(false)}>
              <Link href="/Brands">Brands</Link>
            </li>

            {!session ? (
              <>
                <li onClick={() => setOpen(false)}>
                  <Link href="/login">Login</Link>
                </li>
                <li onClick={() => setOpen(false)}>
                  <Link href="/register">Register</Link>
                </li>
              </>
            ) : (
              <>
                <li onClick={() => setOpen(false)}>
                  <Link href="/Changepassworduser" className="text-green-600">
                    Change Password
                  </Link>
                </li>

                <li>
                  <button
                    onClick={LogOut}
                    className="text-red-600 text-left cursor-pointer"
                  >
                    Sign out
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}
