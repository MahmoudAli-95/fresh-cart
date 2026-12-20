import slide1 from "@/assets/images/hero-img-slider-1.webp";
import slide2 from "@/assets/images/hero-img-slider-2.webp";
import slide3 from "@/assets/images/hero-img-slider-3.webp";
import CommonSlider from "@/components/shared/CommonSlider/CommonSlider";
const slides = [
  {
    src: slide1.src,
    label: "Slide1",
  },
  {
    src: slide2.src,
    label: "Slide2",
  },
  {
    src: slide3.src,
    label: "Slide3",
  },
];

export default function MainSlider() {
  return (
    <section>
      <div className="container mx-auto">
        <CommonSlider slides={slides} variant="main" />
      </div>
    </section>
  );
}
