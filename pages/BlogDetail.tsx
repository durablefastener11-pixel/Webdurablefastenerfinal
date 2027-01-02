            })}
          </main>
        </article>
      </div>

      <footer className="max-w-6xl mx-auto px-6 mb-32">
        <div className="bg-zinc-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,179,8,0.1),transparent)]" />
          <div className="relative z-10 flex flex-col items-center">
            <CheckCircle2 className="text-yellow-500 mb-8" size={48} />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Built for Industrial Strength</h2>
            <p className="text-zinc-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              Join 500+ global partners who trust Durable Fastener for high-precision manufacturing.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <a href="tel:+918758700704" className="flex items-center justify-center gap-2 bg-yellow-500 text-black font-black px-12 py-5 rounded-full text-[10px] uppercase tracking-widest hover:bg-white hover:scale-105 transition-all shadow-xl shadow-yellow-500/20 w-full sm:w-auto">
                <Phone size={18} />
                <span>Engineering</span>
              </a>
              <button onClick={() => setIsModalOpen(true)} className="bg-yellow-500 text-black font-black px-12 py-5 rounded-full text-[10px] uppercase tracking-widest hover:bg-white hover:scale-105 transition-all shadow-xl shadow-yellow-500/20 w-full sm:w-auto">
                Request Samples
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* --- WHATSAPP REQUEST MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center px-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-[2.5rem] shadow-2xl z-10">
              <h2 className="text-2xl font-bold text-white mb-2">Request Samples</h2>
              <p className="text-zinc-400 text-sm mb-8 font-serif italic">Get high-precision industrial samples delivered to your facility.</p>
              <form onSubmit={handleWhatsAppShare} className="space-y-5">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-yellow-500 block mb-2">Requirement Screw Name</label>
                  <input required type="text" placeholder="e.g. Drywall Screw Phillips Head" className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-all" onChange={(e) => setFormData({...formData, screwName: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-yellow-500 block mb-2">Quantity</label>
                    <input required type="text" placeholder="e.g. 5000 Pcs" className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-all" onChange={(e) => setFormData({...formData, quantity: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-yellow-500 block mb-2">City</label>
                    <input required type="text" placeholder="e.g. Rajkot" className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 transition-all" onChange={(e) => setFormData({...formData, city: e.target.value})} />
                  </div>
                </div>
                <button type="submit" className="w-full bg-yellow-500 text-black font-black py-4 rounded-xl text-[10px] uppercase tracking-[0.2em] hover:bg-white transition-all shadow-xl shadow-yellow-500/10">Submit Inquiry to WhatsApp</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BlogDetail;
