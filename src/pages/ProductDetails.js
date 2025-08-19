// import React, { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
// import Navbar from "../components/Navbar";

// const ProductDetails = () => {
//   const location = useLocation();
//   const product = location.state?.product;

//   const baseURL = "http://localhost:8000/";

//   const colors = product?.color
//     ? typeof product.color === "string"
//       ? product.color.split(",").map((c) => c.trim())
//       : product.color
//     : [];

//   const images = [
//     product?.image,
//     product?.image_1,
//     product?.image_2,
//     product?.image_3,
//   ].filter(Boolean);

//   const [mainImage, setMainImage] = useState("");
//   const [quantity, setQuantity] = useState(1);
//   const [selectedColor, setSelectedColor] = useState(colors[0] || "");

//   useEffect(() => {
//     if (images.length > 0) {
//       setMainImage(images[0]);
//     }
//   }, [product]);

//   if (!product) {
//     return (
//       <div className="text-center mt-10 text-red-600">No product found</div>
//     );
//   }

//   const increaseQuantity = () => {
//     if (quantity < product.stock) {
//       setQuantity(quantity + 1);
//     }
//   };

//   const decreaseQuantity = () => {
//     if (quantity > 1) {
//       setQuantity(quantity - 1);
//     }

//   };
//   const handleAddToCart = () => {
//     const cartItem = {
//       ...product,
//       selectedColor,
//       quantity,
//     };
  
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     cart.push(cartItem);
//     localStorage.setItem("cart", JSON.stringify(cart));
  
//     alert("Product added to cart!");
//   };
  

//   return (
//     <>
//       <Navbar />
//       <div className="flex flex-col md:flex-row p-8 gap-8 mt-10 mb-10">
//         {/* Left Side - Image */}
//         <div className="w-full md:w-1/2 flex flex-col items-center">
//           <img
//             src={baseURL + mainImage}
//             alt={product.name}
//             className="w-full max-w-sm h-auto object-contain border rounded-lg mb-4"
//           />

//           {/* Thumbnails Only (No Video) */}
//           <div className="flex gap-3 flex-wrap justify-center">
//             {images.map((img, index) => (
//               <img
//                 key={index}
//                 src={baseURL + img}
//                 alt={`Thumbnail ${index}`}
//                 onClick={() => setMainImage(img)}
//                 className={`w-20 h-20 object-cover border rounded cursor-pointer transition-transform duration-200 hover:scale-105 ${
//                   mainImage === img ? "ring-2 ring-black" : ""
//                 }`}
//               />
//             ))}
//           </div>
//         </div>

//         {/* Right Side - Info */}
//         <div className="w-full md:w-1/2">
//           <h2 className="text-3xl font-bold text-black mb-4">{product.name}</h2>
//           <p className="text-xl text-gray-700 mb-2">Price: ${product.price}</p>
//           <p className="text-sm text-green-600 mb-2">
//             Stock Available: {product.stock}
//           </p>
//           <p className="text-gray-600 mb-4">{product.description}</p>

//           {/* Select Color */}
//           {colors.length > 0 && (
//             <div className="mb-4">
//               <label className="font-semibold block mb-1">Choose Color:</label>
//               <div className="flex gap-4">
//                 {colors.map((color, idx) => (
//                   <label key={idx} className="flex items-center gap-2">
//                     <input
//                       type="radio"
//                       name="color"
//                       value={color}
//                       checked={selectedColor === color}
//                       onChange={(e) => setSelectedColor(e.target.value)}
//                     />
//                     <span className="capitalize">{color}</span>
//                   </label>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Quantity Selector */}
//           <div className="mb-4">
//             <label className="font-semibold block mb-1">Quantity:</label>
//             <div className="flex items-center gap-4">
//               <button
//                 type="button"
//                 onClick={decreaseQuantity}
//                 className="px-3 py-1 bg-gray-200 rounded text-xl"
//               >
//                 −
//               </button>
//               <span>{quantity}</span>
//               <button
//                 type="button"
//                 onClick={increaseQuantity}
//                 className="px-3 py-1 bg-gray-200 rounded text-xl"
//               >
//                 +
//               </button>
              
//             </div>
//           </div>
//           <button
//   type="button"
//   className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 mt-4"
//   onClick={() => handleAddToCart()} // 👈 yeh function banayenge niche
// >
//   Add to Cart
// </button>

//         </div>
//       </div>
//     </>
//   );
// };

// export default ProductDetails;


import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

const ProductDetails = () => {
  const location = useLocation();
  const product = location.state?.product;

  const baseURL = "http://localhost:8000/";

  const colors = product?.color
    ? typeof product.color === "string"
      ? product.color.split(",").map((c) => c.trim())
      : product.color
    : [];

  const images = [
    product?.image,
    product?.image_1,
    product?.image_2,
    product?.image_3,
  ].filter(Boolean);

  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(colors[0] || "");

  useEffect(() => {
    if (images.length > 0) {
      setMainImage(images[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="text-center mt-10 text-red-600">No product found</div>
    );
  }

  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    const cartItem = {
      ...product,
      selectedColor,
      quantity,
      image: baseURL + mainImage,
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
  };

  return (
    <>
      <Navbar />
      <div className="flex flex-col md:flex-row p-8 gap-8 mt-10 mb-10">
        {/* Left Side - Image */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <img
            src={baseURL + mainImage}
            alt={product.name}
            className="w-full max-w-sm h-auto object-contain border rounded-lg mb-4"
          />

          {/* Thumbnails */}
          <div className="flex gap-3 flex-wrap justify-center">
            {images.map((img, index) => (
              <img
                key={index}
                src={baseURL + img}
                alt={`Thumbnail ${index}`}
                onClick={() => setMainImage(img)}
                className={`w-16 h-16 object-cover border rounded cursor-pointer transition-transform duration-200 hover:scale-105 ${
                  mainImage === img ? "ring-2 ring-black" : ""
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Side - Info */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold text-black mb-4">{product.name}</h2>
          <p className="text-xl text-gray-700 mb-2">Price: ${product.price}</p>
          <p className="text-sm text-green-600 mb-2">
            Stock Available: {product.stock}
          </p>
          <p className="text-gray-600 mb-4">{product.description}</p>

          {/* Select Color */}
          {colors.length > 0 && (
            <div className="mb-4">
              <label className="font-semibold block mb-1">Choose Color:</label>
              <div className="flex gap-4">
                {colors.map((color, idx) => (
                  <label key={idx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="color"
                      value={color}
                      checked={selectedColor === color}
                      onChange={(e) => setSelectedColor(e.target.value)}
                    />
                    <span className="capitalize">{color}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mb-4">
            <label className="font-semibold block mb-1">Quantity:</label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={decreaseQuantity}
                className="px-3 py-1 bg-gray-200 rounded text-xl"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={increaseQuantity}
                className="px-3 py-1 bg-gray-200 rounded text-xl"
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 mt-4"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Video Section */}
      {product.youtube_link && (
        <div className="mt-12 px-4 mb-12">
          <h3 className="text-2xl font-semibold mb-4 text-center text-black">
            Watch Product Video
          </h3>
          <div className="aspect-video w-full max-w-4xl mx-auto mt-6">
            <iframe
              className="w-full h-full rounded-lg"
              src={product.youtube_link.replace("watch?v=", "embed/")}
              title="Product Video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;
