import React, { useState } from 'react';
import { Calendar, MapPin, ArrowRight, CheckCircle2, Anchor, Shield, MousePointerClick } from 'lucide-react';

const EVENTS = [
  {
    title: "Mindful Movement Day",
    dateString: "March 28",
    month: "Mar",
    day: "28",
    location: "Victoria Island",
    duration: "1 Day Event",
    description: "Join our Group Activity Challenge featuring a group walk, energizing yoga session, and a networking event afterward. All activities will be logged on Health Reset Tracker App.",
    features: [
      "10Km Walking Challenge",
      "Group Yoga Session", 
      "Networking Session",
      "Activity Tracking"
    ],
    status: "open",
    icon: <Calendar className="w-4 h-4" />
  },
  {
    title: "Tarkwa Bay Adventure & Wellness Day",
    dateString: "March 29",
    month: "Mar",
    day: "29",
    location: "Tarkwa Bay Beach, Lagos",
    duration: "Full Day",
    description: "A full‑day reset combining fitness, play, and mindfulness in nature. Participants strengthen their bodies through swimming and games, then recharge mentally with a sunset walk and group reflection.",
    features: [
      "Boat ride to Tarkwa Bay (group arrival)",
      "Guided swimming session",
      "Beach volleyball & frisbee",
      "Sunset mindfulness walk",
      "Fresh coconuts & picnic"
    ],
    status: "open",
    icon: <Anchor className="w-4 h-4" />
  },
  {
    title: "Boxing & Combat Fitness Day",
    dateString: "April 11",
    month: "Apr",
    day: "11",
    location: "Fitness Arena",
    duration: "Half Day",
    description: "High-intensity combat fitness day tailored for explosive power and agility. Join the ring for a day of discipline and sweat.",
    features: [
      "Combat Drills", 
      "Agility Training",
      "Sparring Sessions"
    ],
    status: "upcoming",
    icon: <Shield className="w-4 h-4" />
  }
];

const Events: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    event_interest: EVENTS[0].title
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const data = new FormData();
      data.append('form_type', 'event_signup');
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('phone', formData.phone);
      data.append('event_interest', formData.event_interest);

      const response = await fetch('https://hook.eu1.make.com/c4iofu2umyc229lqlfxrubpy3r1brlwh', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        setStatus('success');
        setFormData(prev => ({ ...prev, name: '', email: '', phone: '' }));
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  const handleSelectEvent = (title: string) => {
    setFormData(prev => ({ ...prev, event_interest: title }));
  };

  return (
    <section className="py-24 bg-brand-dark relative min-h-screen">
      <div className="container mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Event Listing */}
          <div className="space-y-8">
            <div>
              <span className="text-brand-accent text-sm font-bold tracking-widest uppercase mb-2 block">Mark Your Calendar</span>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white uppercase mb-6">Upcoming Challenges</h2>
              <p className="text-brand-muted text-lg leading-relaxed">
                Join a cohort of like-minded individuals committed to leveling up. Spots are strictly limited.
              </p>
            </div>

            {/* Scrollable Event Container */}
            <div className="space-y-8 max-h-[80vh] overflow-y-auto pr-4 custom-scrollbar">
              
              {EVENTS.map((event, index) => (
                <div 
                  key={index}
                  onClick={() => event.status === 'open' && handleSelectEvent(event.title)}
                  className={`bg-brand-card border rounded-2xl p-8 relative overflow-hidden transition-all duration-300 group ${
                    event.status === 'open' ? 'cursor-pointer' : 'opacity-70 cursor-not-allowed'
                  } ${
                    formData.event_interest === event.title 
                      ? 'border-brand-accent ring-1 ring-brand-accent' 
                      : 'border-white/10 hover:border-brand-accent/50'
                  }`}
                >
                   {event.status === 'open' ? (
                     <div className="absolute top-0 right-0 bg-brand-accent text-brand-dark text-xs font-bold px-4 py-2 rounded-bl-xl z-10">
                       OPEN FOR REGISTRATION
                     </div>
                   ) : (
                      <div className="absolute top-0 right-0 bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-bl-xl z-10">
                       COMING SOON
                     </div>
                   )}
                   
                   <div className="flex items-start gap-6 mb-6">
                     <div className="bg-brand-dark border border-white/10 rounded-xl p-4 text-center min-w-[80px]">
                        <span className={`block font-bold text-sm uppercase ${event.status === 'open' ? 'text-brand-accent' : 'text-brand-muted'}`}>{event.month}</span>
                        <span className="block text-white font-display font-bold text-3xl">{event.day}</span>
                     </div>
                     <div>
                       <h3 className="text-white font-display font-bold text-2xl uppercase mb-2">{event.title}</h3>
                       <div className="flex items-center gap-4 text-sm text-brand-muted mb-4">
                          <span className="flex items-center gap-1">{event.icon} {event.duration}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.location}</span>
                       </div>
                       <p className="text-brand-muted text-sm leading-relaxed">
                         {event.description}
                       </p>
                     </div>
                   </div>

                   <div className="space-y-3 pt-6 border-t border-white/10">
                      {event.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle2 className={`w-4 h-4 ${event.status === 'open' ? 'text-brand-accent' : 'text-brand-muted'}`} />
                          <span className="text-white text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                   </div>

                   <button 
                    disabled={event.status !== 'open'}
                    className={`mt-6 w-full py-3 rounded text-sm font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 ${
                      formData.event_interest === event.title
                        ? 'bg-brand-accent text-brand-dark'
                        : event.status === 'open' 
                          ? 'bg-white/5 text-white hover:bg-white/10'
                          : 'bg-white/5 text-brand-muted cursor-not-allowed opacity-50'
                    }`}
                   >
                     {event.status === 'open' 
                       ? (formData.event_interest === event.title ? 'Selected' : 'Select Event')
                       : 'Opens Soon'}
                     {event.status === 'open' && formData.event_interest !== event.title && <MousePointerClick className="w-4 h-4" />}
                   </button>
                </div>
              ))}

            </div>
          </div>

          {/* Registration Form */}
          <div className="sticky top-32">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl">
              <h3 className="font-display font-bold text-3xl text-white mb-2">Secure Your Spot</h3>
              <p className="text-brand-muted text-sm mb-8">
                Fill out the form below to register interest. Our team will send you the onboarding packet.
              </p>

              {status === 'success' ? (
                <div className="bg-brand-accent/20 border border-brand-accent text-brand-accent p-6 rounded-lg text-center">
                  <p className="font-bold text-lg mb-2">You're on the list!</p>
                  <p className="text-sm">Check your email for next steps. Let's get to work.</p>
                  <button onClick={() => setStatus('idle')} className="mt-4 text-xs underline">Register another person</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input type="hidden" name="form_type" value="event_signup" />
                  
                  <div>
                    <label className="block text-xs font-bold text-brand-muted uppercase tracking-wider mb-2">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-muted uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-muted uppercase tracking-wider mb-2">Phone (Optional)</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-muted uppercase tracking-wider mb-2">Selected Event</label>
                    <select 
                      value={formData.event_interest}
                      onChange={(e) => setFormData({...formData, event_interest: e.target.value})}
                      className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors appearance-none"
                    >
                      {EVENTS.filter(e => e.status === 'open').map((evt) => (
                        <option key={evt.title} value={evt.title}>{evt.title} ({evt.dateString})</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-brand-accent text-brand-dark font-bold py-4 rounded-lg hover:bg-white transition-colors uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? 'Processing...' : 'Register Now'}
                    {!status && <ArrowRight className="w-4 h-4" />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #a3e635;
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
};

export default Events;