import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter } from "react-icons/fa";  
import { FaRegEnvelope } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { TbPhoneCall } from "react-icons/tb";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-100 border-t border-gray-200 overflow-x-hidden">
      <div className="max-w-[1600px] mx-auto px-4 md:px-10 lg:px-20 py-10 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          
          {/* Logo & Social */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Business Logo</h2>
            <div className="flex space-x-5 text-xl text-gray-600">
              <a href="#" className="hover:text-blue-600"><FaFacebookF /></a>
              <a href="#" className="hover:text-blue-600"><FaLinkedinIn /></a>
              <a href="#" className="hover:text-blue-600"><FaTwitter /></a>
              <a href="#" className="hover:text-blue-600"><FaInstagram /></a>
            </div>
          </div>

          {/* Services + Links (grouped for medium) */}
          <div className="col-span-2 flex flex-col md:flex-row md:justify-between gap-10 flex-wrap">
            
            {/* Our Services */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Our Services</h3>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Plumbing</a></li>
                <li><a href="#" className="hover:text-blue-600">Drainage</a></li>
                <li><a href="#" className="hover:text-blue-600">Bathrooms</a></li>
                <li><a href="#" className="hover:text-blue-600">Commercial</a></li>
              </ul>
            </div>

            {/* Useful Links 1 */}
            <div className="flex">
                <div className="md:mr-10">
                <h3 className="text-lg font-semibold mb-4">Useful Links</h3>
                <ul className="space-y-2 text-gray-600">
                    <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
                    <li><a href="#" className="hover:text-blue-600">Updates</a></li>
                    <li><a href="#" className="hover:text-blue-600">About</a></li>
                    <li><a href="#" className="hover:text-blue-600">Rates</a></li>
                </ul>
                </div>

                {/* Useful Links 2 */}
                <div className="md:mr-30">
                
                <ul className="space-y-2 text-gray-600 mt-10 ">
                    <li><a href="#" className="hover:text-blue-600">Customer Services</a></li>
                    <li><a href="#" className="hover:text-blue-600">Locations</a></li>
                    <li><a href="#" className="hover:text-blue-600">Sitemap</a></li>
                    <li><a href="#" className="hover:text-blue-600">FAQs</a></li>
                </ul>
                </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-4 text-gray-600">
              <li>
                <span className=" flex items-center gap-2"> <IoLocationOutline /> 1 Sail Street, London, SE11 6NQ</span>
              </li>
              <li>
                <span className=" flex items-center gap-2"> <FaRegEnvelope /> enquiries@PlumbingPros.com</span>
              </li>
              <li>
                <span className=" flex items-center gap-2"> <TbPhoneCall /> 020 4527 6474</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 text-center text-sm py-4 px-4 lg:px-20 text-gray-500 flex flex-col md:flex-row justify-between items-center max-w-[1600px] mx-auto">
        
        <p>© Plumbing Pros. All Rights Reserved</p>
        <p>Website by <a href="#" className="text-blue-600 hover:underline">IH Adventure And Creative</a></p>
        
      </div>
    </footer>
  );
};

export default Footer;
