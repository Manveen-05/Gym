import React, { useState } from 'react';
import { testimonials } from '../data';
import { Star, ThumbsUp, MessageSquare, AlertCircle, Sparkles, Filter, ArrowDownNarrowWide, Check, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState<'google' | 'transformations'>('google');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('relevant');
  const [expandedDispute, setExpandedDispute] = useState<boolean>(true); // Let Deepika's owner response be visible/toggleable
  const [votedReviews, setVotedReviews] = useState<Record<string, boolean>>({});

  // Popular tags in the Google reviews
  const tags = [
    'All',
    'trainers',
    'equipment',
    'clean space',
    'aerobics / bhangra',
    'deadlift / crossfit'
  ];

  // Helper to categorize reviews by simulated keywords
  const filterReviewsByTag = (tag: string) => {
    const googleReviews = testimonials.filter(t => t.isGoogleReview);
    if (tag === 'All') return googleReviews;
    
    const searchStr = tag.toLowerCase();
    
    if (searchStr.includes('trainers')) {
      return googleReviews.filter(t => 
        t.content.toLowerCase().includes('trainer') || 
        t.content.toLowerCase().includes('coaching') || 
        t.content.toLowerCase().includes('sir') ||
        t.content.toLowerCase().includes('guidance') ||
        t.content.toLowerCase().includes('staff') ||
        t.content.toLowerCase().includes('faculties') ||
        t.name.toLowerCase().includes('yamini')
      );
    }
    if (searchStr.includes('equipment')) {
      return googleReviews.filter(t => 
        t.content.toLowerCase().includes('equipment') || 
        t.content.toLowerCase().includes('machine') || 
        t.content.toLowerCase().includes('facility')
      );
    }
    if (searchStr.includes('clean')) {
      return googleReviews.filter(t => 
        t.content.toLowerCase().includes('clean') || 
        t.content.toLowerCase().includes('maintained') || 
        t.content.toLowerCase().includes('organized')
      );
    }
    if (searchStr.includes('aerobics')) {
      return googleReviews.filter(t => 
        t.content.toLowerCase().includes('aerobics') || 
        t.content.toLowerCase().includes('bhangra')
      );
    }
    if (searchStr.includes('deadlift')) {
      return googleReviews.filter(t => 
        t.content.toLowerCase().includes('crossfit') || 
        t.content.toLowerCase().includes('deadlift') || 
        t.content.toLowerCase().includes('weightlifting')
      );
    }
    
    return googleReviews;
  };

  // Sort reviews based on state
  const sortReviews = (list: typeof testimonials, sortType: string) => {
    const copy = [...list];
    if (sortType === 'relevant') {
      return copy.sort((a, b) => {
        const likesA = (a.likes || 0) + (votedReviews[a.id] ? 1 : 0);
        const likesB = (b.likes || 0) + (votedReviews[b.id] ? 1 : 0);
        return likesB - likesA;
      });
    }
    if (sortType === 'newest') {
      const dateWeight = (d?: string) => {
        if (!d) return 0;
        if (d.includes('3 months')) return 5;
        if (d.includes('6 months')) return 4;
        if (d.includes('8 months')) return 3;
        if (d.includes('1 year')) return 2;
        return 1;
      };
      return copy.sort((a, b) => dateWeight(b.date) - dateWeight(a.date));
    }
    if (sortType === 'highest') {
      return copy.sort((a, b) => b.rating - a.rating);
    }
    if (sortType === 'lowest') {
      return copy.sort((a, b) => a.rating - b.rating);
    }
    return copy;
  };

  // Filter and sort Google reviews
  const filteredGoogleReviews = sortReviews(filterReviewsByTag(selectedTag), sortBy);

  // Get only transformations
  const transformations = testimonials.filter(t => !t.isGoogleReview);

  // Google score statistics
  const scoreStats = [
    { stars: 5, percentage: 92, count: 226 },
    { stars: 4, percentage: 8, count: 20 },
    { stars: 3, percentage: 0, count: 0 },
    { stars: 2, percentage: 0, count: 0 },
    { stars: 1, percentage: 0, count: 0 },
  ];

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setVotedReviews(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="testimonials" className="py-14 md:py-16 bg-[#050505] text-white relative overflow-hidden">
      {/* Ambient Radial Glowing Elements from Elegant Theme */}
      <div className="absolute top-[20%] right-[-100px] w-[500px] h-[500px] bg-[#78C2C0]/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[-100px] w-[400px] h-[400px] bg-[#78C2C0]/3 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full font-sans">
        
        {/* Header Block with high contrast typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white">
              AWAKENED <span className="text-zinc-500 font-serif italic lowercase font-normal">outcomes</span>.
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-xl font-normal leading-relaxed">
              Read transparent feedback, real local Google highlights, and biometric outcomes recorded across our performance laboratories.
            </p>
          </div>

          {/* Elegant Tabs for Google Reviews vs Case Studies */}
          <div className="flex bg-white/[0.03] p-1 border border-white/5 rounded-xl self-start">
            <button
              onClick={() => setActiveTab('google')}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                activeTab === 'google'
                  ? 'bg-brand-cyan text-brand-black shadow-[0_4px_12px_rgba(88,230,230,0.2)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Google Reviews
              <span className={`px-1.5 py-0.5 rounded text-[10px] ${activeTab === 'google' ? 'bg-black/10 text-brand-black font-semibold' : 'bg-white/5 text-zinc-400'}`}>
                4.9★
              </span>
            </button>
            <button
              onClick={() => setActiveTab('transformations')}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                activeTab === 'transformations'
                  ? 'bg-brand-cyan text-brand-black shadow-[0_4px_12px_rgba(88,230,230,0.2)]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Transformations
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tab content wrapper with custom smooth transitions */}
        {activeTab === 'google' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT 4 COLS: Google Summary Widget Panel */}
            <div className="lg:col-span-4 bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 space-y-8 sticky top-24 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-brand-cyan/10 text-brand-cyan rounded-xl flex items-center justify-center font-bold text-sm uppercase border border-brand-cyan/10">
                    G
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Google Reviews</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>

              {/* Massive Score Block */}
              <div className="space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-6xl md:text-7xl font-black font-mono tracking-tighter text-white">4.9</span>
                  <div className="space-y-1">
                    <div className="flex text-brand-cyan">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-brand-cyan text-brand-black" />
                      ))}
                    </div>
                    <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">246 Verified Reviews</p>
                  </div>
                </div>
              </div>

              {/* Stars Breakdown bars (interactive-looking) */}
              <div className="space-y-2.5 pt-4 border-t border-white/5">
                {scoreStats.map((stat) => (
                  <div key={stat.stars} className="flex items-center text-xs gap-3 font-mono">
                    <span className="w-3 text-zinc-400 font-bold">{stat.stars}</span>
                    <Star className="w-3 h-3 text-zinc-600 fill-zinc-800" />
                    <div className="flex-grow h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-cyan rounded-full shadow-[0_0_8px_rgba(88,230,230,0.5)]"
                        style={{ width: `${stat.percentage}%` }}
                      ></div>
                    </div>
                    <span className="w-8 text-right text-zinc-500 text-[10px]">{stat.count}</span>
                  </div>
                ))}
              </div>

              {/* Authentic Google Meta details */}
              <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-2">
                <div className="text-[10px] uppercase tracking-wider text-[#78C2C0] font-bold font-mono">GYM BIOMETRICS</div>
                <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                  BodyWoke holds a high 4.9 average for mechanical trainers and hygiene, optimized for performance elite requirements.
                </p>
              </div>
            </div>

            {/* RIGHT 8 COLS: Search, Filters & Actual Review Feed list */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Filter controls panel */}
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 md:p-6 space-y-4 backdrop-blur-md">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-400 uppercase tracking-widest font-bold">
                    <Filter className="w-3.5 h-3.5 text-brand-cyan" />
                    Filter by Experience
                  </div>

                  {/* Dynamic Sorting Control */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold font-mono">Sort:</span>
                    <div className="flex bg-white/5 border border-white/5 p-0.5 rounded-lg text-[10px] uppercase font-bold tracking-widest text-[#78C2C0]">
                      {['relevant', 'newest', 'highest', 'lowest'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setSortBy(type)}
                          className={`px-2.5 py-1.5 rounded transition-all ${
                            sortBy === type 
                              ? 'bg-brand-cyan text-brand-black font-black' 
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Highly styled pill buttons for filters */}
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSelectedTag(tag)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all border ${
                        selectedTag === tag
                          ? 'bg-brand-cyan text-brand-black border-brand-cyan font-black'
                          : 'bg-white/5 text-zinc-300 border-white/5 hover:border-brand-cyan/20 hover:text-white'
                      }`}
                    >
                      {tag} {tag !== 'All' && selectedTag === tag && <span className="ml-1 text-[8px]">✓</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reviews Feed items list */}
              <div className="space-y-4">
                {filteredGoogleReviews.length === 0 ? (
                  <div className="text-center py-16 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <p className="text-zinc-400 text-sm font-mono uppercase tracking-widest">No reviews found matching this filter</p>
                    <button 
                      onClick={() => setSelectedTag('All')} 
                      className="mt-4 px-4 py-2 border border-white/10 text-white text-xs uppercase tracking-widest rounded-lg hover:bg-white/5 transition-all transition-colors"
                    >
                      Reset Filter
                    </button>
                  </div>
                ) : (
                  filteredGoogleReviews.map((review) => {
                    const isVoted = votedReviews[review.id];
                    const displayedLikes = (review.likes || 0) + (isVoted ? 1 : 0);
                    
                    return (
                      <div
                        key={review.id}
                        className={`bg-white/[0.02] border rounded-2xl p-6 md:p-8 space-y-4 transition-all relative overflow-hidden backdrop-blur-md ${
                          review.rating === 1 
                            ? 'border-red-500/30 bg-red-950/[0.02] shadow-[0_0_20px_rgba(239,68,68,0.03)]' 
                            : 'border-white/5 hover:border-brand-cyan/20'
                        }`}
                      >
                        {/* Top Bio and details */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-800 border border-white/5">
                              <img
                                src={review.image}
                                alt={review.name}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-black uppercase text-white tracking-wide">{review.name}</h4>
                                {review.localGuide && (
                                  <span className="text-[8px] tracking-widest uppercase font-mono font-bold bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/25 px-1.5 py-0.5 rounded leading-none">
                                    Local Guide
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-zinc-400 font-mono leading-none">
                                {review.reviewCount && `${review.reviewCount} review${review.reviewCount > 1 ? 's' : ''}`}
                                {review.photoCount && ` • ${review.photoCount} photo${review.photoCount > 1 ? 's' : ''}`}
                              </p>
                            </div>
                          </div>

                          <div className="text-right space-y-1">
                            <div className="flex gap-0.5 justify-end">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3.5 h-3.5 ${
                                    i < review.rating
                                      ? 'text-brand-cyan fill-brand-cyan text-brand-black'
                                      : 'text-zinc-800 fill-zinc-800'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="block text-[10px] text-zinc-500 font-mono italic">{review.date}</span>
                          </div>
                        </div>

                        {/* Review Content */}
                        <div className="pt-2">
                          <p className="text-sm text-zinc-300 leading-relaxed font-normal whitespace-pre-line">
                            "{review.content}"
                          </p>
                        </div>

                        {/* Bottom Actions Row */}
                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                          {/* Helpful button */}
                          <button
                            onClick={(e) => handleLike(review.id, e)}
                            className={`flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest font-mono transition-colors ${
                              isVoted ? 'text-brand-cyan font-black' : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            <ThumbsUp className={`w-3.5 h-3.5 ${isVoted ? 'fill-brand-cyan/10' : ''}`} />
                            Helpful ({displayedLikes})
                          </button>

                          {review.ownerReply && (
                            <button
                              onClick={() => setExpandedDispute(!expandedDispute)}
                              className="text-[10px] uppercase font-mono font-bold tracking-wider text-amber-500 bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/10 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
                            >
                              <MessageSquare className="w-3 h-3 text-amber-500" />
                              {expandedDispute ? 'Hide Gym Dispute Reply' : 'Read Owner Reply (Active Dispute)'}
                            </button>
                          )}
                        </div>

                        {/* Expandable Owner Reply (Savage Delhi Gym Owner response layout) */}
                        {review.ownerReply && expandedDispute && (
                          <div className="mt-4 p-5 bg-gradient-to-r from-amber-500/[0.02] to-red-500/[0.02] border border-amber-500/10 rounded-xl space-y-3 relative">
                            {/* Alert Stripe decoration */}
                            <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-amber-500 to-red-500"></div>
                            
                            <div className="flex items-center justify-between pl-2">
                              <div className="flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-widest">
                                <AlertCircle className="w-4 h-4" />
                                Custom Dispute • Bodywoke Owner Response
                              </div>
                              <span className="text-[9px] text-zinc-500 font-mono italic">{review.ownerReply.date}</span>
                            </div>
                            
                            <p className="pl-2 text-xs md:text-sm text-zinc-300 leading-relaxed font-normal whitespace-pre-line border-l border-white/5">
                              {review.ownerReply.content}
                            </p>

                            <div className="pl-2 pt-2 flex items-center justify-between text-[9px] uppercase tracking-widest font-mono font-bold text-zinc-500">
                              <span>VERIFICATION CHECKED</span>
                              <span className="text-amber-500/80 font-black">MEMBERSHIP REVOKED / BAN ENFORCED</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>
        ) : (
          /* Case Studies & Transformations Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {transformations.map((item) => (
              <div
                key={item.id}
                className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-brand-cyan/20 transition-all group shadow-xl relative overflow-hidden backdrop-blur-md"
              >
                {/* Glow effects inside card */}
                <div className="absolute top-[-20%] right-[-20%] w-[150px] h-[150px] bg-[#78C2C0]/3 rounded-full blur-[40px] pointer-events-none group-hover:bg-[#78C2C0]/5 transition-all duration-500"></div>

                <div className="space-y-6">
                  {/* Rating with modern display */}
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#78C2C0] text-brand-black" />
                    ))}
                    <span className="ml-1 text-[10px] font-mono tracking-widest font-bold text-[#78C2C0]">CALIBRATED RESULT</span>
                  </div>

                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed italic font-normal">
                    "{item.content}"
                  </p>
                </div>

                {/* Profile Block + Biometric Outcome Badge overlay */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-white/5 mt-8">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full overflow-hidden border border-white/5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-white leading-tight">{item.name}</h4>
                      <p className="text-[10px] text-zinc-400 leading-none">{item.role}</p>
                    </div>
                  </div>

                  {item.transformation && (
                    <div className="bg-white/5 border border-white/5 rounded-xl p-3 space-y-1">
                      <div className="text-[8px] uppercase tracking-widest font-mono font-black text-zinc-400">
                        Biometric Outcome
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black uppercase text-[#78C2C0] tracking-wide">
                          {item.transformation.stat}
                        </span>
                        <span className="text-[9px] font-mono text-zinc-400">
                          ({item.transformation.before} → {item.transformation.after})
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
