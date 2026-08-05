import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="bg-brand-pink/20 px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="font-[family-name:var(--font-rounded)] text-sm font-bold tracking-widest text-brand-pink-deep">
            CONTACT
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal">
            お問い合わせ
          </h1>
        </div>
        <div className="mt-12">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
