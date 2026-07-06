import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { easingEntrance } from '../motionTokens';

interface CommunityPageProps {
  reducedMotion: boolean;
}

const communityMembers = [
  {
    id: 'chris-williams',
    name: 'Chris Williams',
    role: 'Poet & regular',
    bio: 'Sits by the window every morning. Published her first chapbook here over a double espresso.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    likes: ['The Espresso Manifesto', 'Velvet Chaos Latte'],
    reviews: [
      { text: 'The espresso here is the only thing that keeps my writer\'s block at bay. Pure liquid poetry.', rating: 5 },
    ],
    joinDate: 'Jan 2026',
    visits: 142,
  },
  {
    id: 'tsega-janice',
    name: 'Tsega Janice',
    role: 'Entrepreneur',
    bio: 'Café regular since day one. Started a startup from the long table by the window.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    likes: ['White Chocolate Cappuccino', 'Croissant'],
    reviews: [
      { text: 'Best remote working café in Tembisa. The WiFi is solid and the cappuccinos are divine.', rating: 5 },
      { text: 'I launched my first app from this table. The energy here is unmatched.', rating: 5 },
    ],
    joinDate: 'Feb 2026',
    visits: 98,
  },
  {
    id: 'tony-brown',
    name: 'Tony Brown',
    role: 'Novelist & Sketch Artist',
    bio: 'Always sketching in his corner booth. Working on his second novel between flat whites.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    likes: ['The Espresso Manifesto', 'Blueberry Muffin'],
    reviews: [
      { text: 'I\'ve written more in this café in a month than I did at home in a year. The vibe is everything.', rating: 5 },
    ],
    joinDate: 'Mar 2026',
    visits: 76,
  },
  {
    id: 'lucy-ndaba',
    name: 'Lucy Ndaba',
    role: 'Freelance Designer',
    bio: 'Café regular and die-hard. Brings her tablet and creates magic over lattes every Tuesday.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    likes: ['Velvet Chaos Latte', 'Chocolate Cake'],
    reviews: [
      { text: 'The Velvet Chaos Latte is a masterpiece. I order two every time — one for me, one for inspiration.', rating: 5 },
    ],
    joinDate: 'Jan 2026',
    visits: 115,
  },
  {
    id: 'thabo-mokoena',
    name: 'Thabo Mokoena',
    role: 'Music Producer',
    bio: 'Comes for the Sunday acoustic sessions. Says the cold brew is the best in Gauteng.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    likes: ['Cold Brew', 'Croissant'],
    reviews: [
      { text: 'Sunday sessions here are legendary. Great music, great coffee, great people.', rating: 5 },
      { text: 'The cold brew is cold, bold, and absolutely unforgettable.', rating: 4 },
    ],
    joinDate: 'Apr 2026',
    visits: 53,
  },
  {
    id: 'nomsa-dlamini',
    name: 'Nomsa Dlamini',
    role: 'Book Club Organizer',
    bio: 'Runs the Wednesday evening book club. Has never missed a session since launch.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    likes: ['White Chocolate Cappuccino', 'Carrot Cake'],
    reviews: [
      { text: 'Our book club found its home at Flavored. The staff even keep our favourite table reserved.', rating: 5 },
    ],
    joinDate: 'Feb 2026',
    visits: 87,
  },
];

const CommunityPage: React.FC<CommunityPageProps> = ({ reducedMotion }) => {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const activeMember = communityMembers.find((m) => m.id === selectedMember);

  return (
    <PageTransition>
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24" aria-label="Community">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easingEntrance }}
          className="text-center mb-16"
        >
          <span className="font-body text-brand-terracotta text-[11.5px] font-semibold tracking-[0.06em] uppercase mb-3 block">
            The Flavored Circle
          </span>
          <h1 className="font-display font-semibold text-text-primary text-[40px] sm:text-[52px] leading-tight tracking-[-0.02em] mb-4">
            Our Community
          </h1>
          <p className="font-body text-text-secondary text-[14.5px] leading-relaxed max-w-[520px] mx-auto">
            Meet the regulars, creatives, and dreamers who call Flavored home. See what they love, what they say, and why they keep coming back.
          </p>
        </motion.div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {communityMembers.map((member, idx) => (
            <motion.button
              key={member.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: easingEntrance }}
              onClick={() => {
                setSelectedMember(selectedMember === member.id ? null : member.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`group bg-surface-card rounded-[24px] p-6 border transition-all duration-300 cursor-pointer text-left focus:outline-2 focus:outline-offset-2 focus:outline-brand-coffeeBrown active:scale-[0.98] ${
                selectedMember === member.id
                  ? 'border-brand-caramel shadow-cardLift ring-2 ring-brand-caramel/30'
                  : 'border-accent-dividerLine/15 shadow-soft hover:shadow-cardLift hover:border-brand-coffeeBrown/30'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-brand-caramel/30 group-hover:border-brand-caramel transition-colors"
                />
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-text-primary text-[17px] truncate">
                    {member.name}
                  </h3>
                  <span className="font-body text-brand-terracotta text-[11.5px] font-semibold tracking-[0.04em] uppercase">
                    {member.role}
                  </span>
                </div>
              </div>

              <p className="font-body text-text-secondary text-[13px] leading-relaxed mb-4 line-clamp-2">
                {member.bio}
              </p>

              {/* Stats row */}
              <div className="flex items-center gap-4 text-[11.5px] font-body text-text-muted">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-brand-caramel fill-current" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {member.likes.length} likes
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-brand-caramel fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  {member.reviews.length} reviews
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-brand-caramel fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {member.visits} visits
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Selected Member Detail Panel */}
        <AnimatePresence>
          {activeMember && (
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: easingEntrance }}
              className="bg-gradient-to-b from-brand-coffeeBrown to-brand-espresso rounded-[32px] p-8 sm:p-10 text-text-onDark shadow-cardLift border border-brand-coffeeBrown/30 mb-12"
            >
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8 pb-6 border-b border-white/10">
                <img
                  src={activeMember.image}
                  alt={activeMember.name}
                  className="w-20 h-20 rounded-full object-cover border-3 border-brand-caramel/50 shadow-medium"
                />
                <div>
                  <h2 className="font-display font-semibold text-[26px] text-text-onDark mb-1">
                    {activeMember.name}
                  </h2>
                  <span className="font-body text-brand-caramel text-[12px] font-semibold tracking-[0.06em] uppercase block mb-2">
                    {activeMember.role}
                  </span>
                  <p className="font-body text-text-onDark/80 text-[14px] leading-relaxed max-w-[500px]">
                    {activeMember.bio}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-[12px] font-body text-text-onDark/60">
                    <span>Member since {activeMember.joinDate}</span>
                    <span>{activeMember.visits} visits</span>
                  </div>
                </div>
              </div>

              {/* Favorite Drinks */}
              <div className="mb-8">
                <h3 className="font-display font-semibold text-brand-caramel text-[18px] mb-4">
                  Favorite Orders
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {activeMember.likes.map((like) => (
                    <span
                      key={like}
                      className="bg-white/10 border border-white/15 rounded-full px-4 py-2 font-body text-[12.5px] text-text-onDark/90 flex items-center gap-2"
                    >
                      <svg className="w-3.5 h-3.5 text-brand-caramel fill-current shrink-0" viewBox="0 0 24 24">
                        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {like}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div>
                <h3 className="font-display font-semibold text-brand-caramel text-[18px] mb-4">
                  Reviews
                </h3>
                <div className="space-y-4">
                  {activeMember.reviews.map((review, rIdx) => (
                    <div
                      key={rIdx}
                      className="bg-white/5 border border-white/10 rounded-[20px] p-5"
                    >
                      {/* Stars */}
                      <div className="flex gap-1 mb-3">
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <svg
                            key={sIdx}
                            className={`w-4 h-4 ${sIdx < review.rating ? 'text-brand-caramel fill-current' : 'text-white/20 fill-current'}`}
                            viewBox="0 0 24 24"
                          >
                            <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                          </svg>
                        ))}
                      </div>
                      <p className="font-body text-text-onDark/85 text-[13.5px] leading-relaxed italic">
                        "{review.text}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Close */}
              <div className="mt-8 text-center">
                <button
                  onClick={() => setSelectedMember(null)}
                  className="font-body text-text-onDark/60 hover:text-brand-caramel text-[13px] underline cursor-pointer transition-colors"
                >
                  Close profile
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easingEntrance }}
          className="text-center mt-8"
        >
          <p className="font-body text-text-secondary text-[14.5px] mb-6">
            Want to become part of the Flavored Circle?
          </p>
          <Link
            to="/booking"
            className="bg-brand-cta text-text-onDark rounded-full px-8 py-3.5 font-body font-medium text-[13.5px] tracking-[0.03em] shadow-soft hover:shadow-medium hover:bg-brand-ctaHover active:scale-[0.97] transition-all duration-200 cursor-pointer inline-block focus:outline-2 focus:outline-offset-2 focus:outline-brand-cta"
          >
            Book Your First Visit
          </Link>
        </motion.div>
      </section>
    </PageTransition>
  );
};

export default CommunityPage;
