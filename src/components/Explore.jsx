import ExploreImage from '../assets/exploreImage.png'

const Explore = () => {
  return (
    <section className="bg-[#D9EFDE] w-full rounded-[40px]">
      <div className="flex flex-col items-center justify-center pt-[64px] pb-[20px] px-[20px]">
        <h1 className="text-[#232E26] text-[28px] sm:text-[36px] md:text-[48px] pb-[40px] font-semibold text-center w-full md:w-[768px] leading-tight">
          Find new trails to explore and adventures to embark on.
        </h1>
        <img src={ExploreImage} alt="Explore" className="w-full" />
      </div>
    </section>
  )
}

export default Explore
