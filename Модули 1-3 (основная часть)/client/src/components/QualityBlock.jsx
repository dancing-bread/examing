export default function QualityBlock() {
  return (
    <section className="rounded-2xl overflow-hidden border border-banquet-peach shadow-soft animate-fade-up flex flex-row bg-white">
      <div className="flex-1 p-4 flex flex-col justify-center min-w-0">
        <h3 className="!text-base">Качество сервиса</h3>
        <p className="text-sm mt-2 leading-relaxed text-banquet-muted">
          Продуманное меню, аккуратная сервировка и команда, которая заботится о гостях.
        </p>
      </div>
      <img
        src="/quality_img/quality.webp"
        alt="Качество банкетного обслуживания"
        className="w-[120px] shrink-0 object-cover"
      />
    </section>
  )
}
