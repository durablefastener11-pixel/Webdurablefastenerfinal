                        onUpload={uploadFileToSupabase}
                        setDraggable={(state) => setDraggableBlockId(state ? block.id : null)}
                      />
                    </div>

                    {/* INSERT IN-BETWEEN BUTTON */}
                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', margin: '4px 0', zIndex: 10 }}>
                      <div style={{ position: 'absolute', width: '100%', height: '1px', background: '#e4e4e7', top: '50%', zIndex: -1, opacity: 0.5 }} />
                      <button 
                        type="button" 
                        onClick={() => setInsertIndex(insertIndex === index + 1 ? null : index + 1)}
                        style={{ background: '#f4f4f5', border: '1px solid #d4d4d8', color: '#71717a', borderRadius: 99, padding: '4px 10px', fontSize: 9, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', transition: 'all 0.2s' }}
                        className="hover:border-yellow-400 hover:text-yellow-600 hover:bg-yellow-50"
                      >
                        <Plus size={10} /> INSERT BLOCK
                      </button>
                    </div>

                    {/* IN-BETWEEN INSERTION PANEL */}
                    {insertIndex === index + 1 && (
                      <div style={{ background: '#fafafa', border: '1.5px dashed #d4d4d8', borderRadius: 16, padding: 18, margin: '8px 0 16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                          <span style={{ fontSize: 9, fontWeight: 800, color: '#71717a', letterSpacing: '0.1em' }}>SELECT BLOCK TO INSERT HERE</span>
                          <button type="button" onClick={() => setInsertIndex(null)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}><X size={14}/></button>
                        </div>
                        <AddBlockPanel onAdd={(type) => addBlockAtIndex(type, index + 1)} />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* DEFAULT ADD TO BOTTOM */}
            <div style={{ background: '#fff', border: '1.5px solid #e4e4e7', borderRadius: 16, padding: 18 }}>
               <p style={{ fontSize: 9, fontWeight: 800, color: '#a1a1aa', letterSpacing: '0.14em', textTransform: 'uppercase', margin: '0 0 13px' }}>Add to Bottom</p>
              <AddBlockPanel onAdd={(type) => addBlockAtIndex(type)} />
            </div>
          </div>

          {/* RIGHT — LIVE PREVIEW */}
          {showPreview && (
            <div style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 53px)', background: '#fff' }}>
              <article style={{ maxWidth: 640, margin: '0 auto', padding: '32px 26px 80px' }}>
                {imagePreview && (
                  <div style={{ marginBottom: 28, borderRadius: 16, overflow: 'hidden', aspectRatio: '16/9' }}>
                    <img src={imagePreview} alt="Cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
                  </div>
                )}
                <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 800, lineHeight: 1.2, color: '#0f0f0f', margin: '0 0 12px' }}>{formData.title}</h1>
                {blocks.map(block => <PreviewBlock key={block.id} block={block}/>)}
              </article>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddBlog;
