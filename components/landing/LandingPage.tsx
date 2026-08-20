import { ArrowRight, MapPin, Sparkles, Users } from 'lucide-react';

export default function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <section className='page landing-page flex items-center'>
      <div className='landing-hero grid w-full items-center gap-10 rounded-[32px] p-6 sm:p-10 lg:grid-cols-[1.05fr_.95fr] lg:p-12'>
        <div className='relative z-10 max-w-2xl'>
          <div className='mb-7 flex items-center gap-3'>
            <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff3e8d] to-[#765cff] font-black shadow-lg shadow-pink-500/15'>
              ✦
            </div>
            <div>
              <div className='font-extrabold tracking-wide'>EXTROVERTS</div>
              <div className='text-[10px] tracking-[.25em] text-white/40'>
                PARTY • HANGOUT • VIBE
              </div>
            </div>
          </div>
          <div className='landing-chip mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white/65'>
            <Sparkles size={14} className='text-pink-300' />
            18+ community
          </div>
          <h1 className='text-5xl font-extrabold leading-[1.02] tracking-[-.045em] sm:text-7xl'>
            Find your people.
            <span className='gradient-text block'>Own your vibe.</span>
          </h1>
          <p className='mt-6 max-w-xl text-base leading-7 text-[#aaa5b8] sm:text-lg'>
            Meet people, make plans and discover spontaneous parties, hangouts
            and good energy around you.
          </p>
          <button
            onClick={onStart}
            className='primary-btn mt-8 flex max-w-sm items-center justify-center gap-2'
          >
            Get started <ArrowRight size={18} />
          </button>
          <div className='mt-6 flex flex-wrap gap-3 text-xs text-white/40'>
            <span className='landing-chip inline-flex items-center gap-2 rounded-full px-3 py-2'>
              <Users size={14} />
              Meet new people
            </span>
            <span className='landing-chip inline-flex items-center gap-2 rounded-full px-3 py-2'>
              <MapPin size={14} />
              Find nearby plans
            </span>
          </div>
          <p className='mt-5 text-xs text-white/30'>
            By continuing, you agree to our Terms & Community Guidelines.
          </p>
        </div>
        <div className='landing-visual relative z-10 mx-auto w-full max-w-md rounded-[30px] p-5'>
          <div className='relative z-10 rounded-[25px] border border-white/8 bg-gradient-to-br from-pink-500/12 via-white/[.025] to-violet-500/12 p-7'>
            <div className='text-xs font-semibold tracking-[.2em] text-white/35'>
              YOUR NIGHT
            </div>
            <div className='mt-2 text-3xl font-extrabold leading-tight'>
              Make plans.
              <br />
              Meet people.
            </div>
            <p className='mt-3 max-w-xs text-sm leading-6 text-white/40'>
              Your next good memory could start with a simple hello.
            </p>
            <div className='mt-6 flex flex-wrap gap-2'>
              {['Party', 'Hangout', 'Vibe'].map((item) => (
                <span
                  key={item}
                  className='landing-chip rounded-full px-3 py-1.5 text-xs font-semibold text-white/65'
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className='relative z-10 mt-3 grid grid-cols-2 gap-3'>
            {[
              ['Discover', 'Find your scene.'],
              ['Connect', 'Meet your people.'],
              ['Hang out', 'Make real plans.'],
              ['Have fun', 'Good energy only.'],
            ].map(([title, description]) => (
              <div key={title} className='landing-mini-card rounded-2xl p-4'>
                <div className='text-sm font-bold'>{title}</div>
                <div className='mt-1 text-xs leading-5 text-white/35'>
                  {description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
