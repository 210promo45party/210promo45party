import { createFileRoute } from '@tanstack/react-router'
import { getParty, bookParty, getExperiences, addExperience } from '../../server/parties.functions'
import { uploadMedia } from '../../server/upload.functions'
import { useServerFn } from '@tanstack/react-start'
import { useState } from 'react'
import { CalendarIcon, DollarSign, UploadCloud } from 'lucide-react'

export const Route = createFileRoute('/parties/$partyId')({
  loader: async ({ params }) => {
    const partyId = parseInt(params.partyId, 10)
    const party = await getParty({ data: { id: partyId } })
    if (!party) throw new Error('Party not found')
    
    const experiences = await getExperiences({ data: { partyId } })
    return { party, experiences }
  },
  component: PartyDetail,
})

function PartyDetail() {
  const { party, experiences: initialExperiences } = Route.useLoaderData()
  const bookPartyFn = useServerFn(bookParty)
  const addExperienceFn = useServerFn(addExperience)
  const uploadMediaFn = useServerFn(uploadMedia)

  const [bookingStatus, setBookingStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const [expStatus, setExpStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const [experiences, setExperiences] = useState(initialExperiences)

  const handleBook = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBookingStatus('loading')
    const formData = new FormData(e.currentTarget)
    try {
      await bookPartyFn({
        data: {
          partyId: party.id,
          name: formData.get('name') as string,
          email: formData.get('email') as string,
        }
      })
      setBookingStatus('success')
      ;(e.target as HTMLFormElement).reset()
    } catch (err) {
      console.error(err)
      setBookingStatus('idle')
    }
  }

  const handleExperience = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setExpStatus('loading')
    const formData = new FormData(e.currentTarget)
    
    try {
      let mediaUrl = undefined
      let mediaType = undefined
      
      const file = formData.get('file') as File
      if (file && file.size > 0) {
        const uploadData = new FormData()
        uploadData.append('file', file)
        const result = await uploadMediaFn({ data: uploadData })
        mediaUrl = `/api/media/${result.key}`
        mediaType = result.type
      }

      const newExp = await addExperienceFn({
        data: {
          partyId: party.id,
          userName: formData.get('userName') as string,
          content: formData.get('content') as string,
          mediaUrl,
          mediaType,
        }
      })
      
      setExperiences([newExp, ...experiences])
      setExpStatus('success')
      setTimeout(() => setExpStatus('idle'), 3000)
      ;(e.target as HTMLFormElement).reset()
    } catch (err) {
      console.error(err)
      setExpStatus('idle')
    }
  }

  return (
    <div className="min-h-screen bg-black text-white py-16 px-5">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Party Details Header */}
        <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10 relative">
          <div className="aspect-[21/9] w-full">
            <img src={party.imageUrl || ''} alt={party.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 p-8 w-full flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{party.title}</h1>
              <div className="flex flex-wrap gap-4 text-gray-300">
                <span className="flex items-center gap-2"><CalendarIcon className="w-5 h-5" /> {new Date(party.date).toLocaleDateString()}</span>
                <span className="flex items-center gap-2"><DollarSign className="w-5 h-5" /> {party.price} Cover</span>
              </div>
            </div>
            <a href="#book" className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-full font-bold text-lg transition-colors">
              Book Now
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* About Party */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">About the Event</h2>
            <p className="text-gray-300 leading-relaxed text-lg">{party.description}</p>
            <p className="text-gray-400">Join JR and the 210promo45party crew for an unforgettable experience.</p>
          </div>

          {/* Booking Form */}
          <div id="book" className="bg-white/5 border border-white/10 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold mb-6">Book Your Spot</h2>
            {bookingStatus === 'success' ? (
              <div className="bg-green-500/20 text-green-400 p-4 rounded-xl text-center">
                Booking confirmed! See you at the party.
              </div>
            ) : (
              <form onSubmit={handleBook} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                  <input required name="name" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                  <input required type="email" name="email" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500" placeholder="john@example.com" />
                </div>
                <button type="submit" disabled={bookingStatus === 'loading'} className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white py-3 rounded-xl font-bold transition-colors">
                  {bookingStatus === 'loading' ? 'Processing...' : 'Confirm Booking'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Share Experience / Gallery */}
        <div className="space-y-8 pt-12 border-t border-white/10">
          <h2 className="text-3xl font-bold">Share Your Experience</h2>
          
          <form onSubmit={handleExperience} className="bg-white/5 border border-white/10 p-6 rounded-3xl space-y-4">
            <div>
              <input required name="userName" className="w-full bg-white/5 border border-transparent rounded-xl p-3 text-white focus:outline-none focus:bg-white/10" placeholder="Your Name" />
            </div>
            <div>
              <textarea required name="content" className="w-full bg-white/5 border border-transparent rounded-xl p-3 text-white focus:outline-none focus:bg-white/10 h-24" placeholder="Tell us how the party was..."></textarea>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-sm transition-colors">
                <UploadCloud className="w-4 h-4" />
                Upload Photo/Video
                <input type="file" name="file" className="hidden" accept="image/*,video/*" />
              </label>
              <button type="submit" disabled={expStatus === 'loading'} className="ml-auto bg-purple-600 hover:bg-purple-500 disabled:opacity-50 px-6 py-2 rounded-xl font-bold transition-colors">
                {expStatus === 'loading' ? 'Posting...' : 'Post Experience'}
              </button>
            </div>
            {expStatus === 'success' && <p className="text-green-400 text-sm mt-2">Posted successfully!</p>}
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {experiences.map((exp: any) => (
              <div key={exp.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col">
                {exp.mediaUrl && (
                  <div className="aspect-square w-full bg-black/50">
                    {exp.mediaType === 'video' ? (
                      <video src={exp.mediaUrl} controls className="w-full h-full object-cover" />
                    ) : (
                      <img src={exp.mediaUrl} alt="Experience" className="w-full h-full object-cover" />
                    )}
                  </div>
                )}
                <div className="p-5 flex-1">
                  <p className="text-gray-300 mb-4">{exp.content}</p>
                  <p className="text-sm text-purple-400 font-medium">— {exp.userName}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
