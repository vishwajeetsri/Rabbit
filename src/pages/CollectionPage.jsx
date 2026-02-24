import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "../components/Products/FilterSidebar";
import SortOptions from "../components/Products/SortOptions";
import ProductGrid from "../components/Products/ProductGrid";

const CollectionPage = () => {
  const [products, setProducts] = useState([]);
  const SidebarRef = useRef(null);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSideBarOpen(!isSideBarOpen);
  };

  const handleClickOutside = (e) => {
    // close Sidebar if clicked outside
    if (SidebarRef.current && !SidebarRef.current.contains(e.target)) {
      setIsSideBarOpen(false);
    }
  };

  useEffect(() => {
    //add Event listner for clicks
  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    // clean event listner
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  useEffect(() => {
    setTimeout(() => {
      const fetchProducts = [
        {
          _id: 2,
          name: "Product 1",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=7",
            },
          ],
        },

        {
          _id: 3,
          name: "Product 2",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=8",
            },
          ],
        },

        {
          _id: 4,
          name: "Product 3",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=9",
            },
          ],
        },

        {
          _id: 5,
          name: "Product 4",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=10",
            },
          ],
        },

        {
          _id: 6,
          name: "Product 1",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=11",
            },
          ],
        },

        {
          _id: 7,
          name: "Product 2",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=12",
            },
          ],
        },

        {
          _id: 8,
          name: "Product 3",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=13",
            },
          ],
        },

        {
          _id: 9,
          name: "Product 4",
          price: 100,
          images: [
            {
              url: "https://picsum.photos/500/500?random=14",
            },
          ],
        },
      ];
      setProducts(fetchProducts);
    }, 1000);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row">
      {/* Mobile Filter Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden border p-2 flex justify-center items-center"
      >
        <FaFilter className="mr-2" /> Filters
      </button>

      {/* Filter Sidebar */}    
      <div
        ref={SidebarRef}
        className={`${isSideBarOpen ? "translate-x-0" : "-translate-x-full"}
      fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0`}
      >
        <FilterSidebar />
      </div>
      <div className="grow p-4">
         <h2 className="text-2xl uppercase mb-4">All Collection</h2>

         {/* Sort Options */}
         <SortOptions />

            {/* Product Grid */}
            <ProductGrid products={products}/>
      </div>
    </div>
  );
};

export default CollectionPage;
