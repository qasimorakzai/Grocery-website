
import bg from "../assets/images/banner-1.jpg";

export default function Hero() {
  return (
    <div className="relative flex flex-col" style={{ minHeight: '100vh' }}>
      {/* BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      />
      
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50" />
      
      {/* MAIN CONTENT - Flex grow se space lega */}
      <div className="relative z-10 container mx-auto px-4 grow flex flex-col justify-center pt-20">
        
        {/* LEFT SIDE CONTENT */}
        <div className="max-w-2xl ml-19">
          <h1 className="text-7xl font-bold text-black mb-4 leading-[1.6]">
           <span className="text-[#6BB252]"> Organic</span> <span className="font-mono">Foods</span> <br/>
           <span className="font-mono">at your</span> <br/>Doorsteps
          </h1>
          <p className="text-gray-200 mb-8">
            Dignissim massa diam elementum.
          </p>
          
          <div className="flex gap-4 mb-16">
            <button className="bg-green-400 text-white px-8 py-3 rounded-lg hover:bg-green-700">
              START SHOPPING
            </button>
            <button className=" bg-sky-600 hover:bg-sky-300 rounded-xl text-white px-8 py-3 ">
              JOIN NOW
            </button>
          </div>

          {/* Stats Row */}
          <div className="flex gap-8 text-white ml-8">
            <div>
              <div className="text-3xl font-bold">14k+</div>
              <div className="text-sm text-gray-300">PRODUCT VARIETIES</div>
            </div>
            <div>
              <div className="text-3xl font-bold">50k+</div>
              <div className="text-sm text-gray-300">HAPPY CUSTOMERS</div>
            </div>
            <div>
              <div className="text-3xl font-bold">10+</div>
              <div className="text-sm text-white">STORE LOCATIONS</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 BOXES - Background ke bilkul BOTTOM par, NO SPACE */}
      <div className="relative z-10 container mx-auto px-4 mt-14 ml-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-0">
          {/* Box 1 */}
          <div className="bg-[#6BB252] p-6 rounded-t-lg shadow-lg">
            <h3 className="text-xl text-white font-bold mb-2">Fresh from farm</h3>
            <p className="text-white-600">
              Lorem ipsum dolor sit amet, consectetur adipi elit.
            </p>
          </div>

          {/* Box 2 */}
          <div className="bg-[#364127] p-6 rounded-t-lg shadow-lg">
            <h3 className="text-xl text-white font-bold mb-2">100% Organic</h3>
            <p className="text-white-600">
              Lorem ipsum dolor sit amet, consectetur adipi elit.
            </p>
          </div>

          {/* Box 3 */}
          <div className="bg-[#F95F05] p-6 rounded-t-lg shadow-lg">
            <h3 className="text-xl text-white font-bold mb-2">Free Delivery</h3>
            <p className="text-white-600">
              Lorem ipsum dolor sit amet, consectetur adipi elit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

