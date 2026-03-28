import { useState, useMemo } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [results, setResults] = useState([]);
  const [booking, setBooking] = useState(null);

  const scrollTo = (id) =>
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });

  // 🔥 FIXED IMAGES + DOUBLE DATA (40 flights)
  const flights = Array.from({ length: 40 }, (_, i) => ({
    from: ["Delhi", "Mumbai", "Bangalore", "Chennai"][i % 4],
    to: ["Dubai", "Paris", "Bali", "London", "Tokyo", "New York"][i % 6],
    price: `₹${10000 + i * 1500}`,
    img: `https://picsum.photos/400/300?random=${i + 1}`,
  }));

  const hotels = Array.from({ length: 12 }, (_, i) => ({
    img: `https://picsum.photos/400/300?random=${100 + i}`,
    name: "Luxury Hotel",
    price: "₹5,000/night",
  }));

  const cars = Array.from({ length: 12 }, (_, i) => ({
    img: `https://picsum.photos/400/300?random=${200 + i}`,
    name: "Premium Car",
    price: "₹2,000/day",
  }));

  const jets = Array.from({ length: 12 }, (_, i) => ({
    img: `https://picsum.photos/400/300?random=${300 + i}`,
    name: "Private Jet",
    price: "₹1,00,000/hr",
  }));

  const fromCities = useMemo(
    () => [...new Set(flights.map((f) => f.from))],
    []
  );

  const toCities = useMemo(() => {
    if (!from) return [...new Set(flights.map((f) => f.to))];
    return [...new Set(flights.filter((f) => f.from === from).map((f) => f.to))];
  }, [from]);

  const handleSearch = () => {
    if (!from || !to) return alert("Select From & To ❗");
    setResults(flights.filter((f) => f.from === from && f.to === to));
  };

  return (
    <div className="bg-gradient-to-r from-purple-300 via-pink-200 to-blue-200">

      {/* NAVBAR */}
      <div className="fixed top-0 w-full flex justify-between px-10 py-4 bg-white/30 backdrop-blur z-20">
        <h1 className="font-bold">✈️ AyushBooking</h1>

        <div className="flex gap-6">
          <span onClick={() => scrollTo("home")} className="cursor-pointer">Home</span>
          <span onClick={() => scrollTo("flights")} className="cursor-pointer">Flights</span>
          <span onClick={() => scrollTo("hotels")} className="cursor-pointer">Hotels</span>
          <span onClick={() => scrollTo("cars")} className="cursor-pointer">Cars</span>
          <span onClick={() => scrollTo("jets")} className="cursor-pointer">Jets</span>
        </div>
      </div>

      {/* HERO */}
      <div
        id="home"
        className="h-screen flex items-center justify-center pt-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://picsum.photos/1600/900?random=999')",
        }}
      >
        <div className="bg-white/40 backdrop-blur-xl p-10 rounded-3xl w-[90%] max-w-5xl">

          <h1 className="text-4xl text-center font-bold mb-6">
            FLY IN STYLE ARRIVE IN COMFORT ✈️
          </h1>

          {/* SEARCH */}
          <div className="flex gap-3 justify-center flex-wrap">
            <select
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setTo("");
              }}
              className="p-2 rounded"
            >
              <option value="">From</option>
              {fromCities.map((c, i) => (
                <option key={i}>{c}</option>
              ))}
            </select>

            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="p-2 rounded"
            >
              <option value="">To</option>
              {toCities.map((c, i) => (
                <option key={i}>{c}</option>
              ))}
            </select>

            <button
              onClick={handleSearch}
              className="bg-blue-600 text-white px-4 rounded"
            >
              Search
            </button>
          </div>

          {/* RESULTS */}
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {results.map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white/50 p-3 rounded-xl"
              >
                <img src={f.img} className="rounded mb-2" />
                <p>{f.from} → {f.to}</p>
                <p>{f.price}</p>

                <button
                  onClick={() => setBooking(f)}
                  className="bg-green-500 px-3 py-1 rounded mt-2"
                >
                  Book Now
                </button>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* SECTION GENERATOR */}
      {[{ id:"flights", title:"Flights", data:flights },
        { id:"hotels", title:"Hotels", data:hotels },
        { id:"cars", title:"Cars", data:cars },
        { id:"jets", title:"Private Jets", data:jets }
      ].map((sec,i)=>(
        <div key={i} id={sec.id} className="p-10">
          <h2 className="text-2xl mb-4">{sec.title}</h2>

          <div className="grid md:grid-cols-3 gap-4">
            {sec.data.slice(0,9).map((item,index)=>(
              <motion.div
                key={index}
                whileHover={{ scale: 1.08 }}
                className="bg-white/40 p-4 rounded-xl"
              >
                <img src={item.img || item} className="rounded mb-2" />
                <p>{item.name || sec.title}</p>
                <p>{item.price || "Best Price"}</p>

                <button
                  onClick={()=>setBooking(item)}
                  className="bg-blue-600 text-white px-3 py-1 rounded mt-2"
                >
                  Book Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      {/* BOOKING MODAL */}
      {booking && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h2 className="text-xl mb-3">Booking</h2>
            <input placeholder="Name" className="w-full mb-2 p-2 border" />
            <input placeholder="Email" className="w-full mb-2 p-2 border" />

            <button
              onClick={() => {
                alert("Booking Confirmed 🎉");
                setBooking(null);
              }}
              className="bg-green-600 text-white w-full p-2"
            >
              Confirm
            </button>

            <button
              onClick={() => setBooking(null)}
              className="mt-2 text-red-500"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* CONTACT */}
      <div className="p-10 text-center bg-black text-white">
        <h2 className="text-2xl mb-2">Contact</h2>
        <p>Ayush Pawar</p>
        <p>pawarayush633@gmail.com</p>
        <p>9355494996</p>
        <p>Dadri, India</p>
      </div>

    </div>
  );
}