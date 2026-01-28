import { FadeIn } from "../ui/motion-wrapper";

export function MapSection() {
  return (
    <FadeIn direction="up" delay={0.2} className="w-full">
      <section className="w-full mb-3">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.5180449546187!2d105.80709247599184!3d21.05196178697987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134555d2895ab97%3A0x6a67606f6a7ce647!2zQ8O0bmcgdHkgVE5ISCBUcsOtIFR14buHIE5ow6JuIFThuqFvIFZBSVggVknhu4BUIE5BTQ!5e0!3m2!1sen!2s!4v1769586160939!5m2!1sen!2s"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="VAIX Vietnam Office Location"
          className="w-full"
        />
      </section>
    </FadeIn>
  );
}
