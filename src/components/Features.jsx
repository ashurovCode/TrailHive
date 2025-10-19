import Image1 from '../assets/Image1.png'
import Image2 from '../assets/Image2.png'
import Image3 from '../assets/Image3.png'

const Features = () => {
  return (
    <section className="w-full m-auto bg-[#D9EFDE] rounded-[40px]">
      <div className="w-full max-w-[1200px] flex flex-col lg:flex-row justify-between m-auto py-[60px] px-4 lg:px-0 gap-10 lg:gap-0">
        <div className="flex flex-col gap-6">
          <h4 className="text-[#232E26] text-[14px] font-normal uppercase">
            Features
          </h4>
          <h2 className="text-[#232E26] text-[38px] w-full lg:w-[243px] leading-tight md:leading-none font-bold mt-[24px] mb-[24px]">
            Stay Active and Healthy
          </h2>
          <button className="py-[8px] px-[20px] bg-[#232E26] rounded-[50px] text-[#D9EFDE] hover:opacity-80 transition">
            Learn more
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 lg:gap-[80px]">
          <div className="flex flex-col gap-[10px] w-full sm:w-[240px]">
            <img src={Image1} alt="image1" />
            <h3 className="text-[#232E26] text-[16px] font-semibold">
              Access nature
            </h3>
            <p className="text-[#232E26] text-[14px] font-normal">
              With TrailHive, you'll have access to a comprehensive database of
              trails, complete with detailed information on ratings, difficulty
              levels, and user reviews.{' '}
            </p>
          </div>
          <div className="flex flex-col gap-[10px] w-full sm:w-[240px]">
            <img src={Image2} alt="image2" />
            <h3 className="text-[#232E26] text-[16px] font-semibold">
              Discover Hidden Paths
            </h3>
            <p className="text-[#232E26] text-[14px] font-normal">
              TrailHive opens the door to thousands of trails around the world,
              complete with maps, elevation data, and real hiker insights — so
              every trip feels like a new discovery.{' '}
            </p>
          </div>
          <div className="flex flex-col gap-[10px] w-full sm:w-[240px]">
            <img src={Image3} alt="image3" />
            <h3 className="text-[#232E26] text-[16px] font-semibold">
              Plan Smarter Adventures
            </h3>
            <p className="text-[#232E26] text-[14px] font-normal">
              From easy nature walks to challenging hikes, TrailHive helps you
              choose the perfect route with detailed trail stats, conditions,
              and community reviews.{' '}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features
