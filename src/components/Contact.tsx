import { useState } from 'react'
import { Send } from 'lucide-react'
import { Layer, Reveal, SectionTitle } from './Depth'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement form submission
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="wrap">
        <SectionTitle lines={['Me', 'Contacter']} />

        {/* Scène : carte holo à l'arrière, fenêtre verre devant, chacune à sa profondeur */}
        <div className="relative mx-auto max-w-3xl md:py-14">
          <Layer depth={-0.6} rotate={-6} className="absolute inset-[8%_-4%_8%_18%] max-md:hidden">
            <div className="holo-card stage-card" />
          </Layer>
          <Layer depth={1.5} rotate={90} className="absolute -left-6 -top-4 z-20 w-16 max-md:hidden">
            <chrome-star points="4" />
          </Layer>

          <Layer depth={0.3} className="relative z-10 md:mr-[22%]">
            <Reveal>
              <form onSubmit={handleSubmit} className="glass-win gap-5">
                <div className="win-bar">
                  <i /><i /><i />
                  <span className="ml-auto text-mist">Transmission.exe</span>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="text-lilac">Nom</span>
                    <input
                      type="text"
                      className="field"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter identity..."
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-lilac">Email</span>
                    <input
                      type="email"
                      className="field"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="user@network.com"
                    />
                  </label>
                </div>
                <label className="grid gap-2">
                  <span className="text-lilac">Message</span>
                  <textarea
                    rows={4}
                    className="field"
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Let's talk"
                  />
                </label>
                <button type="submit" className="btn-chrome w-full">
                  <Send size={14} />
                  Send message
                </button>
              </form>
            </Reveal>
          </Layer>
        </div>
      </div>
    </section>
  )
}

export default Contact
