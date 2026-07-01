import Banner from "../components/Banner";
import ContactSection from "../components/ContactSection";
import bannerImage from "../assets/contactbanner.png";

export default function Contact() {
  return (
    <>
      <Banner
        title="Contact"
        backgroundImage={bannerImage}
        breadcrumbs={["Contact"]}
      />

      <ContactSection />

      <iframe
        title="Google Map"
        className="w-full h-[500px]"
        loading="lazy"
        src="https://maps.google.com/maps?q=Dhaka&t=&z=13&ie=UTF8&iwloc=&output=embed"
      />
    </>
  );
}