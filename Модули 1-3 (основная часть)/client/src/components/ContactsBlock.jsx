export default function ContactsBlock() {
  return (
    <section className="rounded-2xl border-l-4 border-banquet-red bg-white p-4 shadow-soft animate-fade-up">
      <h2 className="!text-lg">Контакты</h2>
      <p className="text-sm mt-2 leading-relaxed">
        г. Москва, ул. Большая Ордынка, д. 15
      </p>
      <a
        href="tel:+74951234567"
        className="inline-block text-sm mt-2 font-semibold text-banquet-gold hover:text-banquet-red transition-colors"
      >
        +7 (495) 123-45-67
      </a>
      <p className="text-secondary mt-3 leading-relaxed">
        Банкеты с изысканными блюдами и вниманием к деталям.
      </p>
    </section>
  )
}
