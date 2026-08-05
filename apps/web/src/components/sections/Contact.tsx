import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="bg-brand-pink/30 px-4 py-24">
      <div className="mx-auto w-full max-w-3xl">
        <div className="text-center">
          <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep">
            CONTACT
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal">
            お問い合わせ
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-charcoal/70">
            見学・体験のご相談も承っております。お気軽にお問い合わせください。
          </p>
        </div>

        <div className="mt-12">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
