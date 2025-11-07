"use client";


import { Search } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const SearchBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  //  const [query, setQuery] = useState(searchParams.get("search") || "");

     const currentSearch = searchParams.get("search") || "";

       const [query, setQuery] = useState(currentSearch);


//  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const params = new URLSearchParams(searchParams.toString());
//     if (query) params.set("search", query);
//     else params.delete("search");

//     router.push(`/products?${params.toString()}`);
//   };

   // Redirect to /products when clicking search icon or pressing Enter
  const handleSearch = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();

    // Always go to the /products page when searching
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());

    router.push(`/products?${params.toString()}`);
  };

  // Optional: allow Enter key to trigger search
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };



  return (
    // <div className='hidden sm:flex items-center gap-2 rounded-md ring-1 ring-gray-200 px-2 py-1 shadow-md'>
    //   <Search className="w-4 h-4 text-gray-500"/>
    //   <input id="search" placeholder="Search..." className="text-sm outline-0"/>
    // </div>

     <form
      onSubmit={handleSearch}
      className="hidden sm:flex items-center gap-2 rounded-md ring-1 ring-gray-200 px-2 py-1 shadow-md"
    >
      <Search className="w-4 h-4 text-gray-500" />
      <input
        id="search"
        placeholder="Search..."
        className="text-sm outline-0"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyPress}
      />
    </form>
  )
}

export default SearchBar