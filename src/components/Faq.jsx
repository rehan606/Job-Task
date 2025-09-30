import React from 'react'

const Faq = () => {
  return (
    <div className='max-w-[1600px]  bg-gray-100 mx-auto py-10 md:py-20 md:px-10 lg:px-20 flex flex-col items-center'>
      <div>
        <h1 className='text-[24px] md:text-[32px] lg:text-[48px] font-bold text-center mb-[30px] mb:mb-[24px] lg:mb-[58px] text-[#1B1743] px-2'>Frequently asked questions</h1>
      </div>
      <div className='max-w-[920px] '>
        <div className="join join-vertical bg-gray-100 text-[#1B1743] px-4">
          <div className="collapse collapse-arrow join-item border-base-300 border-b ">
            <input type="radio" name="my-accordion-4"  defaultChecked />
            <div className="collapse-title font-semibold text-[16px] md:text-[20px] lg:text-[28px]  ">Do plumbers deal with heating?</div>
            <div className="collapse-content text-[14px] lg:text-[18px] pr-16 ">Some of our local plumber are also gas registered and experienced working on heating systems, bathrooms and kitchens.</div>
          </div>
          <div className="collapse collapse-arrow join-item border-base-300 border-b">
            <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold text-[16px] md:text-[20px] lg:text-[28px]  ">Do you charge a call out fee?</div>
            <div className="collapse-content text-[14px] lg:text-[18px] pr-16  ">Yes, we charge a call out fee for our services. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi dicta necessitatibus repudiandae dignissimos quo molestias laboriosam inventore quaerat rem aut? </div>
          </div>
          <div className="collapse collapse-arrow join-item border-base-300 border-b">
            <input type="radio" name="my-accordion-4" />
            <div className="collapse-title font-semibold text-[16px] md:text-[20px] lg:text-[28px]  ">How quickly can your company send out an engineer?</div>
            <div className="collapse-content text-[14px] lg:text-[18px] pr-16  ">We aim to send out an engineer within 24 hours of your request. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quasi dicta necessitatibus repudiandae dignissimos quo molestias laboriosam inventore quaerat rem aut?</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Faq
