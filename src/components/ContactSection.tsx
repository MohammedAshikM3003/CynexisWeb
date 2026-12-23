import { BrandMark } from "@/components/BrandMark";
import { SectionNav } from "@/components/SectionNav";
import { ContactForm } from "@/components/ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      data-section="contact"
      className="min-h-[900px] flex flex-col pt-5 pb-16 bg-[#F9FBFF] border-t border-[#E8EFFA] scroll-mt-24"
    >
      <SectionNav activeId="contact" ariaLabel="Contact Page Navigation" />

      <div className="max-w-3xl mx-auto px-6 md:px-10 w-full pt-14">
        <div className="text-center mb-10">
          <BrandMark variant="section" className="mb-4" />
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F172A]">
            Send an <span className="text-[#0055FD]">Inquiry</span>
          </h2>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
