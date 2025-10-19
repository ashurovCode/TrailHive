import SectionBg from '../assets/SectionBg.png'
import DellLogo from '../assets/organizations/dell.png'
import LatticeLogo from '../assets/organizations/lattice.png'
import NcrLogo from '../assets/organizations/ncr.png'
import PacifiLogo from '../assets/organizations/pacificfunds.png'
import RakutenLogo from '../assets/organizations/rakuten.png'
import TedLogo from '../assets/organizations/ted.png'
import ZendeskLogo from '../assets/organizations/zendesk.png'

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
            "TrailHive has completely changed the way I explore the outdoors.
            The personalized trail recommendations and virtual challenges have
            kept me motivated and engaged with my adventures."
          </h1>
          <p className="text-[#D9EFDE] text-[18px] sm:text-[20px] md:text-[24px]">
            - John R.
          </p>
        </div>

        {/* Logos Section */}
        <div className="flex flex-col items-center pb-16">
          <h2 className="text-[#D9EFDE] text-[16px] sm:text-[18px] md:text-[20px] text-center px-2">
            Trusted by teams at over 1,000 of the world’s leading organizations
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-[30px] sm:gap-[40px] md:gap-[60px] mt-[40px] md:mt-[55px]">
            <img
              src={DellLogo}
              alt="Dell"
              className="w-[80px] sm:w-[100px] md:w-auto"
            />
            <img
              src={LatticeLogo}
              alt="Lattice"
              className="w-[80px] sm:w-[100px] md:w-auto"
            />
            <img
              src={NcrLogo}
              alt="NCR"
              className="w-[80px] sm:w-[100px] md:w-auto"
            />
            <img
              src={PacifiLogo}
              alt="Pacific Funds"
              className="w-[80px] sm:w-[100px] md:w-auto"
            />
            <img
              src={RakutenLogo}
              alt="Rakuten"
              className="w-[80px] sm:w-[100px] md:w-auto"
            />
            <img
              src={TedLogo}
              alt="TED"
              className="w-[80px] sm:w-[100px] md:w-auto"
            />
            <img
              src={ZendeskLogo}
              alt="Zendesk"
              className="w-[80px] sm:w-[100px] md:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonial
