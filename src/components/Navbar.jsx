import logo from "../assets/images/logo.svg";

export default function Navbar() {
  return (
    <nav className="w-full bg-#747474 shadow-md">
      <div className="max-w-7xl  px-6 py-6 flex items-center justify-between">
        
        {/* Logo */}
        <div className="px-2 ml-2">
          <img src={logo} alt="Logo" className=" object-cover " />
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-lg font-medium ">
          <li className="hover:text-blue-600 transition cursor-pointer text-shadow-lg">Home</li>
          <li className="hover:text-blue-600 transition cursor-pointer text-shadow-lg">About</li>
          <li className="hover:text-blue-600 transition cursor-pointer text-shadow-lg">Contact Us</li>
        </ul>
      </div>
    </nav>
  );
}
