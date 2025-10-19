import HeroImg from '../assets/HeroImage.png'

const Hero = () => {
  return (
    <div className="w-full max-w-[1200px] flex flex-col gap-[80px] md:flex-row items-center justify-between mx-auto mt-[64px] mb-[64px] px-4 md:px-0">
      <div className="w-full max-w-[600px] md:max-w-[620px] lg:max-w-[610px]">
        <h1 className="text-[#D9EFDE] text-[40px] sm:text-[60px] md:text-[85px] font-bold leading-tight md:leading-none">
          Your Ultimate Outdoor Companion
        </h1>
        <p className="text-[#D9EFDE] text-[16px] sm:text-[18px] font-normal mt-[24px] mb-[24px] leading-relaxed">
          Are you tired of spending hours searching for the perfect hiking or
          biking trail? TrailHive - the ultimate outdoor adventure app that
          connects you with the best trails in your area.
        </p>
        <button className="py-[8px] px-[20px] bg-[#D9EFDE] rounded-[50px] text-[#232E26] hover:opacity-80 transition">
          Download the app
        </button>
      </div>
      <div className="w-full flex justify-center md:justify-end mb-8 md:mb-0">
        <img src={HeroImg} alt="Hero" className="w-full max-w-[620px]" />
      </div>
    </div>
  )
}

export default Hero
