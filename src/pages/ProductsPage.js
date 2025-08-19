// // // import React, { useEffect, useState } from "react";
// // // import { useLocation } from "react-router-dom";
// // // import axios from "axios";

// // // const ProductsPage = () => {
// // //   const location = useLocation();
// // //   const subcategory = location.state?.subcategory;

// // //   const [products, setProducts] = useState([]);
// // //   const [loading, setLoading] = useState(true); // 🔁 New loading state

// // //   useEffect(() => {
// // //     if (subcategory?.id) {
// // //       setLoading(true); // Start loading
// // //       axios
// // //         .get(`http://localhost:8000/api/products?subcategory_id=${subcategory.id}`)
// // //         .then((response) => {
// // //           setProducts(response.data);
// // //         })
// // //         .catch((error) => {
// // //           console.error("Error fetching products:", error);
// // //         })
// // //         .finally(() => {
// // //           setLoading(false); // Stop loading after success or error
// // //         });
// // //     }
// // //   }, [subcategory]);

// // //   return (
// // //     <div className="p-6">
// // //       <h2 className="text-2xl font-bold mb-4 text-black">
// // //         {subcategory?.name} Products
// // //       </h2>

// // //       {loading ? (
// // //         <p className="text-gray-500">Loading products...</p> // ⏳ Show while loading
// // //       ) : products.length > 0 ? (
// // //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
// // //           {products.map((product) => (
// // //             <div key={product.id} className="bg-white shadow-md rounded-lg p-4">
// // //               <h3 className="text-lg font-semibold text-black">{product.name}</h3>
// // //               {/* You can add more product info here */}
// // //             </div>
// // //           ))}
// // //         </div>
// // //       ) : (
// // //         <p className="text-gray-500">No products found in this subcategory.</p> // ❌ Only if truly empty
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default ProductsPage;

// // import React, { useEffect, useState } from "react";
// // import { useLocation } from "react-router-dom";
// // import axios from "axios";

// // const ProductsPage = () => {
// //   const location = useLocation();
// //   const subcategory = location.state?.subcategory;

// //   const [products, setProducts] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     if (subcategory?.id) {
// //       setLoading(true);
// //       axios
// //         .get(`http://localhost:8000/api/products?subcategory_id=${subcategory.id}`)
// //         .then((response) => {
// //           setProducts(response.data);
// //         })
// //         .catch((error) => {
// //           console.error("Error fetching products:", error);
// //         })
// //         .finally(() => {
// //           setLoading(false);
// //         });
// //     }
// //   }, [subcategory]);

// //   return (
// //     <div className="p-6">
// //       {/* 🖼️ Show image if exists */}
// //       {subcategory?.image && (
// //         <div className="w-full flex justify-center mb-6">
// //           <img
// //              src={`http://localhost:8000/uploads/products/${subcategory.image}`}

// //             alt={subcategory.name}
// //             className="h-40 object-contain rounded-xl shadow-md"
// //           />
// //         </div>
// //       )}

// //       <h2 className="text-2xl font-bold mb-4 text-black">
// //         {subcategory?.name} Products
// //       </h2>

// //       {loading ? (
// //         <p className="text-gray-500">Loading products...</p>
// //       ) : products.length > 0 ? (
// //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
// //           {products.map((product) => (
// //             <div key={product.id} className="bg-white shadow-md rounded-lg p-4">
// //               <h3 className="text-lg font-semibold text-black">{product.name}</h3>
// //               <h3 className="text-lg font-semibold text-black">{product.image}</h3>
// //             </div>
// //           ))}
// //         </div>
// //       ) : (
// //         <p className="text-gray-500">No products found in this subcategory.</p>
// //       )}
// //     </div>
// //   );
// // };

// // export default ProductsPage;




// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import axios from "axios";

// const ProductsPage = () => {
//   const location = useLocation();
//   const subcategory = location.state?.subcategory;

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (subcategory?.id) {
//       setLoading(true);
//       axios
//         .get(`http://localhost:8000/api/products?subcategory_id=${subcategory.id}`)
//         .then((response) => {
//           setProducts(response.data);
//         })
//         .catch((error) => {
//           console.error("Error fetching products:", error);
//         })
//         .finally(() => {
//           setLoading(false);
//         });
//     }
//   }, [subcategory]);

//   return (
//     <div className="p-6">
//       {/* 🖼️ Subcategory Image */}
//       {subcategory?.image && (
//         <div className="w-full flex justify-center mb-6">
//           <img
//             src={`http://localhost:8000/uploads/products/${subcategory.image}`}
//             alt={subcategory.name}
//             className="h-40 object-contain rounded-xl shadow-md"
//           />
//         </div>
//       )}

//       <h2 className="text-2xl font-bold mb-4 text-black">
//         {subcategory?.name} Products
//       </h2>

//       {loading ? (
//         <p className="text-gray-500">Loading products...</p>
//       ) : products.length > 0 ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
//           {products.map((product) => (
//             <div key={product.id} className="bg-white shadow-md rounded-lg p-4">
//               {product.image ? (
//                 <img
//                   src={`http://localhost:8000/uploads/products/${product.image}`}
//                   alt={product.name}
//                   className="h-40 w-full object-cover mb-3 rounded"
//                 />
//               ) : (
//                 <div className="h-40 bg-gray-100 flex items-center justify-center mb-3 rounded text-gray-500">
//                   No Image
//                 </div>
//               )}
//               <h3 className="text-lg font-semibold text-black">{product.name}</h3>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p className="text-gray-500">No products found in this subcategory.</p>
//       )}
//     </div>
//   );
// };

// export default ProductsPage;

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const ProductsPage = () => {
  const location = useLocation();
  const subcategory = location.state?.subcategory;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (subcategory?.id) {
      setLoading(true);
      axios
        .get(`http://localhost:8000/api/products?subcategory_id=${subcategory.id}`)
        .then((response) => {
          setProducts(response.data);
        })
        .catch((error) => {
          console.error("Error fetching products:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [subcategory]);

  return (
    <div className="p-6">
      {/* 🖼️ Subcategory Image */}
      {subcategory?.image && (
        <div className="w-full flex justify-center mb-6">
          <img
            src={`http://localhost:8000/${subcategory.image}`}
            alt={subcategory.name}
            className="h-40 object-contain rounded-xl shadow-md"
          />
        </div>
      )}

      <h2 className="text-2xl font-bold mb-4 text-black">
        {subcategory?.name} Products
      </h2>

      {loading ? (
        <p className="text-gray-500">Loading products...</p>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white shadow-md rounded-lg p-4">
              {product.image ? (
                <img
                  src={`http://localhost:8000/${product.image}`}
                  alt={product.name}
                  className="h-40 w-full object-cover mb-3 rounded"
                />
              ) : (
                <div className="h-40 bg-gray-100 flex items-center justify-center mb-3 rounded text-gray-500">
                  No Image
                </div>
              )}
              <h3 className="text-lg font-semibold text-black">{product.name}</h3>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No products found in this subcategory.</p>
      )}
    </div>
  );
};

export default ProductsPage;
