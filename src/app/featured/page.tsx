import { springs } from '@/data/springs';
import Link from 'next/link';

export const metadata = {
  title: 'Get Featured on SoakPlanet — Reach Hot Springs Enthusiasts',
  description: 'Promote your hot springs business to thousands of visitors. Featured listings, priority placement, and direct booking links.',
};

export default function FeaturedPage() {
  const totalSprings = springs.length;
  const states = [...new Set(springs.map(s => s.state))].length;

  return (
    <main style={{ fontFamily: 'Inter, system-ui, sans-serif', color: '#1a1a1a' }}>
      
      {/* HERO */}
      <section style={{
        background: 'linear-gradient(135deg, #1a6b5a 0%, #0d4a3d 100%)',
        padding: '80px 24px', textAlign: 'center', color: '#fff',
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <p style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: 2, color: '#c4633e', fontWeight: 600 }}>
            For Hot Springs Businesses
          </p>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 56px)', fontWeight: 700, marginTop: 16, lineHeight: 1.1, fontFamily: 'Playfair Display, serif' }}>
            Get Your Hot Springs in Front of Thousands
          </h1>
          <p style={{ fontSize: 20, marginTop: 24, color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}>
            SoakPlanet is America's most comprehensive hot springs directory — {totalSprings}+ springs across {states} states. 
            Put your business where hot springs enthusiasts are actively looking.
          </p>
          <a href="mailto:sol@executiveintelligence.ai?subject=Featured%20Listing%20on%20SoakPlanet&body=Hi%20SoakPlanet%20team%2C%0A%0AI%27m%20interested%20in%20a%20featured%20listing%20for%20my%20hot%20springs%20business.%0A%0ABusiness%20Name%3A%20%0AWebsite%3A%20%0ALocation%3A%20%0A%0AThanks!"
            style={{
              display: 'inline-block', marginTop: 32,
              background: '#c4633e', color: '#fff', padding: '16px 40px',
              borderRadius: 8, fontSize: 18, fontWeight: 600, textDecoration: 'none',
            }}>
            Get Featured — Starting at $49/mo
          </a>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section style={{ padding: '80px 24px', background: '#faf7f2' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, textAlign: 'center', fontFamily: 'Playfair Display, serif' }}>
            What Featured Listings Include
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 24, marginTop: 48 }}>
            {[
              { icon: '⭐', title: 'Gold Badge', desc: 'Stand out with a premium "Featured" badge on your listing — instant credibility.' },
              { icon: '📍', title: 'Priority Placement', desc: 'Your business appears first on state pages and in search results. Always on top.' },
              { icon: '🔗', title: 'Direct Booking Link', desc: 'A prominent "Book Now" button linking straight to your reservation system.' },
              { icon: '🏷️', title: 'Special Offers', desc: 'Highlight promotions, discounts, or seasonal deals directly on your listing.' },
              { icon: '📊', title: 'Monthly Analytics', desc: 'See how many people viewed your listing and clicked through to your site.' },
              { icon: '🤖', title: 'AI Recommendations', desc: 'Our AI chat assistant recommends featured springs first to visitors asking for advice.' },
            ].map((item, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 12, padding: 32,
                border: '1px solid #e5e5e5',
              }}>
                <div style={{ fontSize: 32 }}>{item.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginTop: 12 }}>{item.title}</h3>
                <p style={{ fontSize: 15, color: '#666', marginTop: 8, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 36, fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>Simple Pricing</h2>
          <p style={{ fontSize: 18, color: '#666', marginTop: 12 }}>No contracts. Cancel anytime. Start reaching customers today.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginTop: 48 }}>
            {/* BASIC */}
            <div style={{
              background: '#fff', borderRadius: 16, padding: '40px 32px',
              border: '2px solid #e5e5e5', textAlign: 'center',
            }}>
              <p style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: 2, color: '#999', fontWeight: 600 }}>Basic</p>
              <div style={{ fontSize: 48, fontWeight: 700, marginTop: 16, color: '#1a6b5a' }}>
                $49<span style={{ fontSize: 18, color: '#999', fontWeight: 400 }}>/mo</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginTop: 24, fontSize: 15, lineHeight: 2.2, color: '#555' }}>
                <li>✓ Gold "Featured" badge</li>
                <li>✓ Top of state page</li>
                <li>✓ Direct booking link</li>
                <li>✓ Special offers display</li>
                <li>✓ Monthly analytics report</li>
                <li style={{ color: '#ccc' }}>✗ Homepage placement</li>
                <li style={{ color: '#ccc' }}>✗ AI priority recommendations</li>
              </ul>
              <a href="mailto:sol@executiveintelligence.ai?subject=Basic%20Featured%20Listing&body=I%27d%20like%20to%20sign%20up%20for%20the%20Basic%20plan%20(%2449%2Fmo).%0A%0ABusiness%3A%20%0AWebsite%3A%20%0ALocation%3A%20"
                style={{
                  display: 'inline-block', marginTop: 24,
                  border: '2px solid #1a6b5a', color: '#1a6b5a', padding: '12px 32px',
                  borderRadius: 8, fontSize: 16, fontWeight: 600, textDecoration: 'none',
                }}>
                Get Started
              </a>
            </div>

            {/* PREMIUM */}
            <div style={{
              background: '#1a6b5a', borderRadius: 16, padding: '40px 32px',
              border: '2px solid #1a6b5a', textAlign: 'center', color: '#fff',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                background: '#c4633e', color: '#fff', fontSize: 12, fontWeight: 700,
                padding: '4px 16px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 1,
              }}>Most Popular</div>
              <p style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: 2, color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>Premium</p>
              <div style={{ fontSize: 48, fontWeight: 700, marginTop: 16 }}>
                $99<span style={{ fontSize: 18, color: 'rgba(255,255,255,0.6)', fontWeight: 400 }}>/mo</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginTop: 24, fontSize: 15, lineHeight: 2.2, color: 'rgba(255,255,255,0.9)' }}>
                <li>✓ Gold "Featured" badge</li>
                <li>✓ Top of state page</li>
                <li>✓ Direct booking link</li>
                <li>✓ Special offers display</li>
                <li>✓ Monthly analytics report</li>
                <li>✓ Homepage "Featured" section</li>
                <li>✓ AI priority recommendations</li>
              </ul>
              <a href="mailto:sol@executiveintelligence.ai?subject=Premium%20Featured%20Listing&body=I%27d%20like%20to%20sign%20up%20for%20the%20Premium%20plan%20(%2499%2Fmo).%0A%0ABusiness%3A%20%0AWebsite%3A%20%0ALocation%3A%20"
                style={{
                  display: 'inline-block', marginTop: 24,
                  background: '#fff', color: '#1a6b5a', padding: '12px 32px',
                  borderRadius: 8, fontSize: 16, fontWeight: 600, textDecoration: 'none',
                }}>
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section style={{ padding: '60px 24px', background: '#faf7f2', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <p style={{ fontSize: 15, color: '#999', textTransform: 'uppercase', letterSpacing: 2, fontWeight: 600 }}>By the Numbers</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 48, marginTop: 24, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: '#1a6b5a' }}>{totalSprings}+</div>
              <div style={{ fontSize: 14, color: '#999' }}>Springs Listed</div>
            </div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: '#1a6b5a' }}>{states}</div>
              <div style={{ fontSize: 14, color: '#999' }}>States Covered</div>
            </div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 700, color: '#1a6b5a' }}>1,200+</div>
              <div style={{ fontSize: 14, color: '#999' }}>Real Photos</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', textAlign: 'center', background: 'linear-gradient(135deg, #0d4a3d, #1a6b5a)', color: '#fff' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>
            Ready to Reach More Visitors?
          </h2>
          <p style={{ fontSize: 18, marginTop: 16, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
            Hot springs enthusiasts are searching for places to soak right now. Make sure they find you first.
          </p>
          <a href="mailto:sol@executiveintelligence.ai?subject=Featured%20Listing%20Inquiry"
            style={{
              display: 'inline-block', marginTop: 32,
              background: '#c4633e', color: '#fff', padding: '16px 40px',
              borderRadius: 8, fontSize: 18, fontWeight: 600, textDecoration: 'none',
            }}>
            Contact Us Today
          </a>
          <p style={{ fontSize: 13, marginTop: 16, color: 'rgba(255,255,255,0.5)' }}>
            Questions? Email sol@executiveintelligence.ai
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '24px', textAlign: 'center', fontSize: 13, color: '#999' }}>
        <Link href="/" style={{ color: '#1a6b5a', textDecoration: 'none' }}>← Back to SoakPlanet</Link>
      </footer>
    </main>
  );
}
