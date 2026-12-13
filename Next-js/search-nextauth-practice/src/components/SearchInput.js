"use client";
import React from "react";
import { useSearchParams, usePathname, useRouter } from 'next/navigation';

const SearchInput = () => {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const pathname = usePathname();
   const { replace } = useRouter();
  function handleSearch(query) {
    if (query) {
      params.set("q", query);
      replace(`${pathname}?${params.toString()}`);
    } else {
      params.delete("q");
       replace(`${pathname}?${params.toString()}`);
    }
    
  }

  return (
    <div>
      <input
        className="border m-3 p-3 w-[500px]"
        placeholder="Search"
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
         defaultValue={searchParams.get('query')?.toString()}
      />
    </div>
  );
};

export default SearchInput;
