import { Heart } from "lucide-react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addCount, decrementCount } from "../../redux/slice";


const SingleProductDetail = () => {
  const [qty, setQty] = useState(1);
  const dispatch = useDispatch();

  const singleProduct = useSelector((state) => state.cart.items);

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">

      <button  className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition cursor-pointer">
        Remove from Cart
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Product Image */}
        <div className="w-full">
          <img
            src="https://www.privacyclo.com/cdn/shop/files/Privacy_Jan_0_05_e7174b14-c430-4eb0-b080-1a8360385ce6.jpg?v=1738563893&width=1445"
            alt="Product"
            className="w-full rounded-xl shadow-lg object-cover"
          />
        </div>

        {/* Product Details */}
        <div>
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800">
            Stylish Black Hoodie
          </h1>

          {/* Price */}
          <p className="text-2xl text-blue-600 font-semibold mt-4">
            $39.99
          </p>

          {/* Description */}
          <p className="mt-4 text-gray-600 leading-relaxed">
            This premium cotton hoodie offers unmatched comfort and durability.
            Perfect for casual wear, gym, or travel. Soft fabric, modern design,
            and long-lasting prints make this hoodie a must-have addition to
            your wardrobe.
          </p>

          {/* Quantity Selector */}
          <div className="mt-6 flex items-center gap-5">
            <span className="font-medium text-gray-700">Quantity:</span>

            <div className="flex items-center border rounded-lg overflow-hidden">
              <button
                onClick={() => qty > 1 && setQty(qty - 1)}
                className="px-4 py-2 bg-gray-200 text-lg cursor-pointer"
              >
                -
              </button>
              <span className="px-6 py-2 text-lg">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="px-4 py-2 bg-gray-200 text-lg cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex items-center gap-5">
            {/* Add to Cart */}
            <button onClick={() => dispatch(addCount(1))} className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition cursor-pointer">
              Add to Cart
            </button>

            <button onClick={() => dispatch(decrementCount())} className="bg-red-600 text-white px-6 py-3 rounded-lg text-lg font-medium hover:bg-red-700 transition cursor-pointer">
              Remove from Cart
            </button>

            {/* Wishlist Button */}
            <button className="p-3 border rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <Heart />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SingleProductDetail;


// import { useEffect, useState } from "react";
// import { useParams } from "react-router";
// import { useNavigate } from "react-router";

// const Updatepage = () => {

//     const { id } = useParams();
//     const [name, setName] = useState("");
//     const [age, setAge] = useState("");
//     const [city, setCity] = useState("");
//     const navigate = useNavigate();


//     useEffect(() => {
//         getUserData();
//     }, []);


//     function editUser() {
//         navigate('/jsonserver/user-list');
//     }


//     const getUserData = async () => {
//         const url = `http://localhost:3000/Users/${id}`;
//         let response = await fetch(url);
//         response = await response.json();
//         setName(response.name);
//         setAge(response.age);
//         setCity(response.city);
//     };

    
//     const updateData = async () => {
//         const url = `http://localhost:3000/Users/${id}`;

//         let response = await fetch(url, {
//             method: 'PATCH',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({ name, age, city })
//         });
//         response = await response.json();


//         if (response) {
//             if (name === "" || age === "" || city === "") {
//                 alert("Please fill all the fields");
//                 return;
//             }
//             alert("User Updated Successfully");
//             editUser();
//         }
//     }


//     const notChange = () => {
//         alert("Changes Not Saved");
//         editUser();
//     }


//     return (
//         <>
//             <div className="container py-3">

//                 <h2 className="mb-4">Update User on JSON API</h2>

//                 <div className="row">
//                     <div className="mb-3">
//                         <label htmlFor="name" className="form-label">Name</label>
//                         <input required value={name} onChange={(event) => setName(event.target.value)} type="text" className="form-control" id="name" />
//                     </div>

//                     <div className="mb-3">
//                         <label htmlFor="age" className="form-label">Age</label>
//                         <input required value={age} onChange={(event) => setAge(event.target.value)} type="number" className="form-control" id="age" />
//                     </div>

//                     <div className="mb-3">
//                         <label htmlFor="city" className="form-label">City</label>
//                         <input required value={city} onChange={(event) => setCity(event.target.value)} type="text" className="form-control" id="city" />
//                     </div>
//                 </div>

//                 <button onClick={updateData} className="mt-2 btn btn-primary">Save</button>

//                 <button onClick={notChange} className="mt-2 ms-3 btn btn-danger">Cancle</button>

//             </div>
//         </>
//     );
// }


// export default Updatepage;
