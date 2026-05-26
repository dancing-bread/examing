import PageLogo from './PageLogo'
import SocialLinks from './SocialLinks'

export default function AuthLayout({ title, subtitle, children, image = '/assets/04.png' }) {
  return (
    <div className="min-h-screen bg-banquet-cream app-shell flex flex-col">
      <div className="relative h-40 overflow-hidden shrink-0">
        <img
          src={image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-banquet-red/85 via-banquet-ink/70 to-banquet-green/60" />
        <div className="relative z-10 flex h-full items-center px-5 gap-4">
          <PageLogo className="h-12 w-12 shrink-0 ring-2 ring-white/30 rounded-full" />
          <div className="text-left min-w-0">
            <h1 className="text-white drop-shadow text-[24px] leading-tight">{title}</h1>
            {subtitle && (
              <p className="text-banquet-peach/90 text-sm mt-1">{subtitle}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 -mt-5 relative z-20 pb-8">
        <div className="card !p-5 max-w-md mx-auto shadow-card">
          {children}
        </div>
      </div>

      <footer className="px-4 pb-8 flex flex-col items-start gap-3 max-w-md mx-auto w-full">
        <SocialLinks className="!justify-start" />
        <p className="text-secondary">Банкетам.Нет — бронирование банкетных залов</p>
      </footer>
    </div>
  )
}
