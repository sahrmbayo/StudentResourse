"use client";
import { useClerk } from "@clerk/nextjs";
import Link from "next/link";

export default function AdminNav() {
  const { user } = useClerk();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/admin/dashboard" className="text-xl font-bold">
          Admin Panel
        </Link>
        <div className="flex items-center gap-4">
          <span>Welcome, {user?.firstName}</span>
          <Link 
            href="/" 
            className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
          >
            Exit Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}