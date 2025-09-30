
const GetInTouch = () => {
  return (
    <section className="max-w-[1600px] w-full py-8 lg:py-20   bg-white flex items-center justify-center overflow-x-hidden px-4 md:px-10 lg:px-20 ">
      <div className=" w-full py-4 md:py-10 lg:py-20 lg:px-20  bg-blue-600 flex flex-col items-center justify-center text-center px-4 md:px-10 rounded-3xl ">
        
        {/* Heading */} 
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-6">
          Get In Touch
        </h2>

        {/* Paragraph */}
        <p className="text-white text-sm sm:text-base max-w-2xl leading-relaxed mb-10">
          Contact us now to enquire our plumbing services, whether you have a commercial project 
          that requires support, or a domestic plumbing task that needs the attention of a trusted professional.
        </p>

        {/* Button */}
        <a
          href="#"
          className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold py-3 px-6 rounded-md hover:bg-gray-100 transition-all duration-300"
        >
          Book a Professional Plumber
          <span className="text-lg">→</span>
        </a>
      </div>
    </section>
  );
};

export default GetInTouch;
