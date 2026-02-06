import React from 'react';
import Image from 'next/image';
const HomeComponent = () => {
  return (
    <section
      className="px-2 md:px-6 w-full section relative h-screen flex items-start md:items-center justify-center md:justify-between flex-col-reverse lg:flex-row gap-10 md:top-40 lg:top-0"
      id="home"
    >
      <div className="text-xl md:text-3xl font-bold space-y-6 ">
        <h1 className="text-3xl md:text-5xl">
          Hi i&apos;m <span className="text-fifth">Abdallah arabi</span>
        </h1>
        <div className="text-lg md:text-2xl font-normal text-white/70 md:w-3/4">
          A multimedia specialist with 7+ years of experience in video editing, shooting, motion
          graphics, and creative direction.
        </div>
        <div>
          <input
            type="button"
            value="Contact Me"
            className="text-white hover:text-fifth bg-white/30 border border-white hover:bg-white/20 p-2 px-4 hover:px-5 cursor-pointer duration-300 mr-4 rounded-full"
          />
          <input
            type="button"
            value="View Work"
            className="text-white hover:text-fifth bg-white/30 border border-white hover:bg-white/20 p-2 px-4 hover:px-5 cursor-pointer duration-300 mr-4 rounded-full"
          />
        </div>
      </div>
      <div>
        <Image src="/IMG_3409.PNG" alt="Home Image" width={800} height={800} className="" />
      </div>
    </section>
  );
};

export default HomeComponent;
