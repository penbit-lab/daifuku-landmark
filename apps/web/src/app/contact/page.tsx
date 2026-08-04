import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-2xl font-bold">お問い合わせ</h1>
      <div className="mt-8">
        <ContactForm />
      </div>
    </section>
  );
}
