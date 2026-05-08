import { Link, createFileRoute } from '@tanstack/react-router'
import { getParties } from '../server/parties.functions'
import { CalendarIcon, Music, Star, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({
  loader: async () => {
    const parties = await getParties()
    return { parties }
  },
  component: HomeIndex,
})

function HomeIndex() {
  const { parties } = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative py-32 px-5 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-blue-900/30 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/50 bg-purple-500/10 text-purple-300 font-medium mb-4">
            CEO: JR
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            210promo45party
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            The ultimate party promoters. We bring the best events, VIP experiences, and unforgettable nights. Book your spot now.
          </p>
          <div className="pt-8">
            <a href="#upcoming-events" className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105">
              View Upcoming Events <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Features/Stats */}
      <div className="border-y border-white/10 bg-white/5 py-12 px-5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="p-4 rounded-2xl bg-purple-500/20 text-purple-400">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold">Premium VIP</h3>
            <p className="text-gray-400">Exclusive access to top-tier tables and bottle service.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="p-4 rounded-2xl bg-pink-500/20 text-pink-400">
              <Music className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold">Top DJs</h3>
            <p className="text-gray-400">Curated lineups featuring the best local and international talent.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="p-4 rounded-2xl bg-blue-500/20 text-blue-400">
              <CalendarIcon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold">Epic Venues</h3>
            <p className="text-gray-400">We host our events at the most sought-after locations.</p>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div id="upcoming-events" className="py-24 px-5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Upcoming Parties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {parties.map((party: any) => (
              <Link
                key={party.id}
                to="/parties/$partyId"
                params={{ partyId: party.id.toString() }}
                className="group block relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={party.imageUrl || ''}
                    alt={party.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex justify-between items-end gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-purple-400 font-medium mb-3">
                        <CalendarIcon className="w-4 h-4" />
                        {new Date(party.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-2">{party.title}</h3>
                      <p className="text-gray-300 line-clamp-2 max-w-md">{party.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm text-gray-400 mb-1">Starting from</div>
                      <div className="text-3xl font-bold text-white">${party.price}</div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center text-gray-500">
        <p className="font-bold mb-2">210promo45party - CEO: JR</p>
        <p>© {new Date().getFullYear()} All rights reserved. Book your next experience with us.</p>
        <p className="mt-4 text-sm">Download our app soon on the App Store and Google Play!</p>
      </footer>
    </div>
  )
}
