import SectionBg from '../assets/Sectionimage2.png'

const Testimonial = () => {
  return (
    <section
      className="bg-center bg-cover bg-no-repeat px-[60px] sm:px-[80px] md:px-[100px]"
      style={{ backgroundImage: `url(${SectionBg})` }}
    >
      <div className="w-full max-w-[1200px] m-auto">
        {/* Testimonial Text */}
        <div className="flex flex-col gap-6 py-16 md:py-20 text-center md:text-left">
          <h3 className="text-[#D9EFDE] text-[14px] font-normal uppercase">
            Testimonial
          </h3>
          <h1 className="text-[#D9EFDE] text-[28px] sm:text-[36px] md:text-[48px] font-bold leading-snug md:leading-tight max-w-full md:max-w-[1020px] mx-auto md:mx-0">
            “TrailHive helped me discover hidden trails I never would’ve found
            on my own. It’s like having a local guide in your pocket every time
            I go hiking.”
          </h1>
          <p className="text-[#D9EFDE] text-[18px] sm:text-[20px] md:text-[24px]">
            - Emily W.
          </p>
          <button className="py-[8px] px-[20px] bg-[#D9EFDE] rounded-[50px] text-[#232E26] hover:opacity-80 transition w-auto self-center md:self-start">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonial
