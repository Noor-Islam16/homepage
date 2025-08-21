import { useState } from "react";
import {
  FaLinkedinIn,
  FaFacebook,
  FaArrowRight,
  FaCircle,
  FaRegCircle,
} from "react-icons/fa";
import { TbYoga, TbBrandTwitterFilled, TbHanger } from "react-icons/tb";
import { SiInstagram } from "react-icons/si";
import { AiOutlineGlobal } from "react-icons/ai";
import { PiFlowerLotusLight } from "react-icons/pi";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  const [activeClass, setActiveClass] = useState("Beginners Yoga");
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const classes = [
    "Beginners Yoga",
    "Stretching",
    "Fly-Yoga",
    "Yin Yoga",
    "Flo Yoga",
  ];

  const services = [
    {
      title: "Get Started With Free Trial",
      desc: "Libero nunc facilisis auctor diam suspendisse pharetra nisi. Mauris ornare imperdiet.",
      button: "Get Started Today",
    },
    {
      logo: <PiFlowerLotusLight className="w-12 h-12" />,
      title: "Spa Area",
      desc: "Libero nunc facilisis auctor diam suspendisse pharetra nisi. Mauris ornare imperdiet.",
      button: "Learn More",
    },
    {
      logo: <TbHanger className="w-12 h-12" />,
      title: "Changing Rooms",
      desc: "Libero nunc facilisis auctor diam suspendisse pharetra nisi. Mauris ornare imperdiet.",
      button: "Learn More",
    },
    {
      logo: <TbHanger className="w-12 h-12" />,
      title: "Equipment Area",
      desc: "Libero nunc facilisis auctor diam suspendisse pharetra nisi. Mauris ornare imperdiet.",
      button: "Learn More",
    },
    {
      logo: <TbYoga className="w-12 h-12" />,
      title: "Free Lessons",
      desc: "Libero nunc facilisis auctor diam suspendisse pharetra nisi. Mauris ornare imperdiet.",
      button: "Learn More",
    },
  ];

  // Calculate items per page based on screen size
  const getItemsPerPage = () => {
    if (typeof window !== "undefined") {
      const width = window.innerWidth;
      if (width < 768) return 1; // Mobile: 1 card
      if (width < 1024) return 2; // Tablet: 2 cards
      return 3; // Desktop: 3 cards
    }
    return 3;
  };

  const itemsPerPage = getItemsPerPage();
  const totalPages = Math.ceil(services.length / itemsPerPage);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentServiceIndex((prev) => (prev + 1) % totalPages);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentServiceIndex((prev) => (prev - 1 + totalPages) % totalPages);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const getCurrentServiceData = () => {
    const start = currentServiceIndex * itemsPerPage;
    const end = start + itemsPerPage;
    return services.slice(start, end);
  };

  // Calculate progress percentage
  const progressPercentage = ((currentServiceIndex + 1) / totalPages) * 100;

  return (
    <div className="font-sans text-gray-800 min-w-screen ">
      {/* Header */}
      <header className="bg-[#728555] text-white text-sm py-2 px-4 pl-1  w-full h-10 sticky  top-0 z-50">
        <div className="container mx-auto flex justify-between items-center">
          {/* Left: Social Icons */}
          <div className="flex gap-3 p-0.5 pl-6">
            <TbBrandTwitterFilled className="text-white text-5xl cursor-pointer hover:text-blue-400 w-4 h-4" />
            <FaFacebook className="text-white text-5xl cursor-pointer hover:text-blue-500 w-4 h-4" />
            <SiInstagram className="text-white text-5xl cursor-pointer hover:text-pink-600 w-4 h-4" />
            <FaLinkedinIn className="text-white text-5xl cursor-pointer hover:text-blue-600 w-4 h-4" />
          </div>

          {/* Center: Language */}
          <div className="flex items-center space-x-1 cursor-pointer hover:text-gray-300 pr-5">
            <AiOutlineGlobal className="text-sm p-0.2" />
            <span>English</span>
            <span className="text-xs">▼</span>
          </div>

          {/* Right: Sign In */}
          <div className="hover:underline pr-5">Sign In</div>
        </div>
      </header>

      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex flex-row space-x-2 justify-center items-center">
            <span className="">
              <img src="/Group 28.png" alt="Logo" className="w-10 h-10" />
            </span>
            <span className="">
              <img src="/Group 3.png" alt="Logo name" className="pt-3" />
            </span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm pr-3">
            <span className="font-{#Inter} font-bold  text-{#3D4E24} hover:underline">
              Home
            </span>
            <span className="font-{#Inter} font-bold  text-{#3D4E24} hover:underline">
              Services <span className="text-xs">▼</span>
            </span>
            <span className="font-{#Inter} font-bold  text-{#3D4E24} hover:underline">
              Our Facility
            </span>
            <span className="font-{#Inter} font-bold  text-{#3D4E24} hover:underline">
              About Us
            </span>
            <span className="font-{#Inter} font-bold  text-{#3D4E24} hover:underline">
              Contact
            </span>
            <span className="font-{#Inter} font-bold  text-{#3D4E24} hover:underline">
              Classes
            </span>
          </nav>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-orange-100 py-12 px-6 text-center md:text-left md:flex items-center justify-between ">
        <div className="max-w-xl mx-auto md:mx-0 pl-15 mt-7">
          <h1 className="font-{#Inter} text-2xl md:text-4xl font-semibold text-green-950  leading-tight w-4xl mt-1">
            Get results with yoga and fitness <br /> classes led by top
            instructors!
          </h1>
          <h3 className="mt-3.5 font-{#Inter}  font-semibold text-green-950">
            {" "}
            Get results with yoga and fitness classes led by top instructors!
          </h3>
          <button className="w-50 !bg-[#3D4E24] mt-7 rounded-full p-3 hover:border-white">
            <div className="flex flex-row space-x-2 justify-center items-center">
              <span className="text-white">Learn More</span>
              <span>
                <FaArrowRight className="text-white" />
              </span>
            </div>
          </button>
        </div>
        <div>
          <img
            src="/hero.png"
            alt="Yoga pose"
            className="max-h-80 mx-auto md:mx-0 mt-8 md:mt-0 w-180 pl-30"
          />
          <div className="flex flex-row space-x-2 justify-center items-center pt-10 mr-175">
            <FaCircle className="bg-{#2E3D17}" />
            <FaRegCircle className="" />
            <FaRegCircle />
          </div>
        </div>
      </section>

      {/* Services with Custom Carousel */}
      <section className="py-12 bg-white text-center">
        <h2 className="text-5xl font-bold text-[#617345]">Our Services</h2>
        <p className="text-[#617345] mb-8">Sub Heading To Explain More</p>

        <div className="container mx-auto px-6">
          <div className="w-full max-w-5xl mx-auto">
            {/* Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {getCurrentServiceData().map((item, index) => (
                <div
                  key={`${currentServiceIndex}-${index}`}
                  className={`transition-all duration-300 ease-in-out ${
                    isTransitioning
                      ? "opacity-0 transform translate-y-4"
                      : "opacity-100 transform translate-y-0"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Card className="bg-[#D0DCBE] border-none shadow-lg hover:scale-105 transition-all duration-300 group hover:bg-[#617345]">
                    <CardContent className="flex flex-col items-center justify-center p-6 h-80">
                      {item.logo && (
                        <div className="mb-4 text-[#3D4E24] group-hover:text-white transition-colors duration-300">
                          {item.logo}
                        </div>
                      )}
                      <h3 className="font-bold text-lg text-[#3D4E24] group-hover:text-white transition-colors duration-300 mb-4 text-center">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#3D4E24] group-hover:text-white transition-colors duration-300 text-center mb-6 leading-relaxed">
                        {item.desc}
                      </p>
                      <button className="mt-auto px-6 py-2 border-2 border-[#3D4E24] bg-[#D0DCBE] group-hover:bg-white rounded-2xl transition-all duration-300">
                        <span className="text-[#3D4E24] transition-colors duration-300">
                          {item.button}
                        </span>
                      </button>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* Progress Bar and Navigation */}
            <div className="flex items-center w-full">
              <div className="flex-1 h-[6px] bg-gray-200 rounded-full overflow-hidden mr-3 md:mr-4">
                <div
                  className="h-full bg-[#617345] transition-all duration-300 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <div className="flex gap-1 md:gap-2">
                <button
                  onClick={prevSlide}
                  disabled={isTransitioning || currentServiceIndex === 0}
                  className="p-2 rounded-full border border-[#617345] hover:border-[#3D4E24] hover:bg-[#3D4E24] hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4 text-[#617345] hover:text-white" />
                </button>
                <button
                  onClick={nextSlide}
                  disabled={
                    isTransitioning || currentServiceIndex === totalPages - 1
                  }
                  className="p-2 rounded-full border border-[#617345] hover:border-[#3D4E24] hover:bg-[#3D4E24] hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ArrowRight className="w-4 h-4 text-[#617345] hover:text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Classes */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold text-center text-green-700">
            Latest Classes
          </h2>
          <p className="text-gray-500 text-center">
            Sub Heading To Explain More
          </p>

          <div className="flex justify-center gap-3 mt-6 flex-wrap">
            {classes.map((cls) => (
              <button
                key={cls}
                onClick={() => setActiveClass(cls)}
                className={`px-4 py-2 rounded-full border text-sm transition ${
                  activeClass === cls
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

          <div className="mt-8 bg-gray-200 rounded-xl p-8 flex flex-col md:flex-row items-center gap-8">
            <img
              src="/yoga-class.png"
              alt="Yoga Class"
              className="rounded-lg w-full md:w-1/2"
            />
            <div>
              <h3 className="text-xl font-semibold">{activeClass}</h3>
              <p className="mt-4 text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipiscing elit.
              </p>
              <button className="mt-6 px-6 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition">
                Get A Free Trial
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 bg-white">
        <h2 className="text-2xl font-bold text-center text-green-700">
          Our Great Team
        </h2>
        <p className="text-gray-500 text-center">Sub Heading To Explain More</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 container mx-auto px-6">
          {[
            { name: "Aarav Shanti", role: "CEO", img: "/team1.png" },
            { name: "Aarav Shanti", role: "CEO", img: "/team2.png" },
            { name: "Kavya Pranaya", role: "CEO", img: "/team3.png" },
            { name: "Aarav Shanti", role: "CEO", img: "/team4.png" },
          ].map((member, idx) => (
            <div key={idx} className="text-center">
              <img
                src={member.img}
                alt={member.name}
                className="rounded-xl mx-auto"
              />
              <h4 className="mt-4 font-semibold">{member.name}</h4>
              <p className="text-gray-500 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Free Membership */}
      <section className="py-12 bg-green-50">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-6">
          <div className="bg-orange-100 p-6 rounded-xl md:w-1/2">
            <h3 className="text-2xl font-bold text-gray-800">
              Free 30-Day Membership
            </h3>
            <p className="mt-4 text-gray-600">
              At arcu neque aliquet laoreet. Id egestas mauris tincidunt ut
              nulla cras.
            </p>
            <div className="flex gap-4 mt-6">
              <button className="px-5 py-2 bg-green-600 text-white rounded-full hover:bg-green-700">
                Book A Session
              </button>
              <button className="px-5 py-2 border border-green-600 text-green-600 rounded-full">
                Contact Us
              </button>
            </div>
          </div>
          <img
            src="/yoga-membership.png"
            alt="Yoga Membership"
            className="rounded-xl md:w-1/2"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-100 py-8 mt-12">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold text-green-700">YOG & International</h4>
            <p className="text-sm mt-2">Copyright 2024 | All Rights Reserved</p>
          </div>
          <div>
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li>Courses</li>
              <li>FAQ</li>
              <li>Services</li>
              <li>Privacy & Policy</li>
              <li>Our Facility</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Contact Info</h4>
            <p className="text-sm mt-2">King Street, 5th Avenue, New York</p>
            <p className="text-sm">08168160501</p>
            <p className="text-sm">yogintl@gmail.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
