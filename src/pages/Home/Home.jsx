import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import PopularFoods from "./sections/PopularFoods";
import Offers from "./sections/Offers";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";
import Navbar from "../../components/Navbar/Navbar";
import FoodSlider from "./sections/FoodSlider";

export default function Home() {
  return (
    <>
      <Hero />
      <FoodSlider/>
      {/* <Categories />   */}
      <PopularFoods />
      <Offers />
      <Testimonials />
      <CTA />
    </>
  );
}