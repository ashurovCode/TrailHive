import Logo from '../assets/FooterLogo.png'
import FacebookIcon from '../assets/Facebook.png'
import InstagramIcon from '../assets/Instagram.png'
import TwiterIcon from '../assets/Twitter.png'
import LinkedInIcon from '../assets/LinkedIn.png'

const Footer = () => {
  return (
    <footer className="w-full max-w-[1200px] mx-auto px-6 pt-[80px] pb-[40px]">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10 md:gap-0">
        <div className="flex justify-center md:justify-start">
          <img src={Logo} alt="TrailHive" className="w-[156px] h-[32px]" />
        </div>
        <div className="flex flex-col sm:flex-row justify-between gap-10 md:gap-[80px] text-center sm:text-left">
          <ul className="flex flex-col gap-[8px]">
            <li className="text-[16px] text-[#D9EFDE] mb-[16px] font-medium">
              App
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Features
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Benefits
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Pricing
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Explore
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Trails
            </li>
          </ul>

          <ul className="flex flex-col gap-[8px]">
            <li className="text-[16px] text-[#D9EFDE] mb-[16px] font-medium">
              Company
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              About
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Jobs
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Press
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Support
            </li>
            <li className="text-[14px] text-[#D9EFDE] hover:opacity-80 cursor-pointer">
              Members
            </li>
          </ul>
        </div>
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent border-b border-b-[#D9EFDE] w-[250px] sm:w-[300px] px-[10px] py-[8px] text-[#D9EFDE] placeholder-[#D9EFDE] focus:outline-none"
            />
            <button className="py-[8px] px-[20px] border border-[#D9EFDE] rounded-[50px] hover:bg-[#D9EFDE]/10 transition text-[#D9EFDE] whitespace-nowrap">
              Subscribe
            </button>
          </div>

          <p className="text-[#D9EFDE] text-[12px] pt-[16px] max-w-[300px] text-center sm:text-left">
            By subscribing you agree to our{' '}
            <span className="underline">Privacy Policy</span>
          </p>
        </div>
      </div>

      <div className="w-full h-[1px] bg-[#D9EFDE] mt-[60px] mb-[32px]"></div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <ul className="flex flex-col md:flex-row gap-[12px] md:gap-[24px] text-center md:text-left">
          <li className="text-[14px] text-[#D9EFDE]">
            © 2023 TrailHive. All rights reserved.
          </li>
          <li className="text-[14px] text-[#D9EFDE] underline cursor-pointer hover:opacity-80">
            Privacy Policy
          </li>
          <li className="text-[14px] text-[#D9EFDE] underline cursor-pointer hover:opacity-80">
            Terms of Service
          </li>
          <li className="text-[14px] text-[#D9EFDE] underline cursor-pointer hover:opacity-80">
            Cookies Settings
          </li>
        </ul>

        <div className="flex gap-4 justify-center">
          <img
            src={FacebookIcon}
            alt="Facebook"
            className="w-[20px] h-[20px] cursor-pointer hover:opacity-70"
          />
          <img
            src={InstagramIcon}
            alt="Instagram"
            className="w-[20px] h-[20px] cursor-pointer hover:opacity-70"
          />
          <img
            src={TwiterIcon}
            alt="Twitter"
            className="w-[20px] h-[20px] cursor-pointer hover:opacity-70"
          />
          <img
            src={LinkedInIcon}
            alt="LinkedIn"
            className="w-[20px] h-[20px] cursor-pointer hover:opacity-70"
          />
        </div>
      </div>
    </footer>
  )
}

export default Footer
