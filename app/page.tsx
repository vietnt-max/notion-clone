export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6" style={{ letterSpacing: '-2.125px' }}>
            Notion Design System
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-60">
            A beautiful Next.js application built with the extracted Notion design system.
            Experience the same elegant colors, typography, and components.
          </p>
          <div className="flex gap-4 justify-center items-center flex-wrap">
            <button className="btn btn-primary">
              Get Started
            </button>
            <button className="btn btn-secondary">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Color Palette Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="card">
              <div className="h-24 rounded-lg mb-4" style={{ backgroundColor: 'var(--color-primary)' }}></div>
              <h3 className="font-semibold mb-2">Primary Blue</h3>
              <p className="text-sm opacity-60">rgb(0, 117, 222)</p>
            </div>
            <div className="card">
              <div className="h-24 rounded-lg mb-4" style={{ backgroundColor: 'var(--color-purple-500)' }}></div>
              <h3 className="font-semibold mb-2">Purple</h3>
              <p className="text-sm opacity-60">#9849e8</p>
            </div>
            <div className="card">
              <div className="h-24 rounded-lg mb-4" style={{ backgroundColor: 'var(--color-green-500)' }}></div>
              <h3 className="font-semibold mb-2">Green</h3>
              <p className="text-sm opacity-60">#1aae39</p>
            </div>
            <div className="card">
              <div className="h-24 rounded-lg mb-4" style={{ backgroundColor: 'var(--color-pink-500)' }}></div>
              <h3 className="font-semibold mb-2">Pink</h3>
              <p className="text-sm opacity-60">#ff64c8</p>
            </div>
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Typography</h2>
          <div className="space-y-6">
            <div className="card">
              <h1 className="text-5xl font-bold mb-2">Heading 1</h1>
              <p className="text-sm opacity-60">64px / Bold / -2.125px letter spacing</p>
            </div>
            <div className="card">
              <h2 className="text-4xl font-bold mb-2">Heading 2</h2>
              <p className="text-sm opacity-60">54px / Bold / -1.875px letter spacing</p>
            </div>
            <div className="card">
              <p className="text-xl mb-2">Body Large - 20px / Regular / -0.125px letter spacing</p>
              <p className="text-base mb-2">Body Medium - 16px / Regular / Standard spacing</p>
              <p className="text-sm">Body Small - 14px / Regular / Standard spacing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Components Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Components</h2>

          {/* Buttons */}
          <div className="card mb-8">
            <h3 className="text-2xl font-semibold mb-6">Buttons</h3>
            <div className="flex gap-4 flex-wrap">
              <button className="btn btn-primary">Primary Button</button>
              <button className="btn btn-secondary">Secondary Button</button>
              <button className="btn" style={{
                backgroundColor: 'white',
                border: '1px solid var(--color-border-base)',
                color: 'var(--color-foreground)'
              }}>
                Tertiary Button
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card">
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: 'var(--color-blue-400)' }}></div>
              <h3 className="text-xl font-semibold mb-2">Feature Card</h3>
              <p className="opacity-60">Beautiful cards with hover effects and shadows from the Notion design system.</p>
            </div>
            <div className="card">
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: 'var(--color-purple-300)' }}></div>
              <h3 className="text-xl font-semibold mb-2">Interactive</h3>
              <p className="opacity-60">Hover over cards to see the smooth shadow transition effect.</p>
            </div>
            <div className="card">
              <div className="h-32 rounded-lg mb-4" style={{ backgroundColor: 'var(--color-secondary)' }}></div>
              <h3 className="text-xl font-semibold mb-2">Responsive</h3>
              <p className="opacity-60">All components are fully responsive and work on all screen sizes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Tokens Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Design Tokens</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Spacing Scale</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <div style={{ width: '4px', height: '20px', backgroundColor: 'var(--color-primary)' }}></div>
                  <span className="text-sm">XS - 4px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div style={{ width: '8px', height: '20px', backgroundColor: 'var(--color-primary)' }}></div>
                  <span className="text-sm">SM - 8px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div style={{ width: '16px', height: '20px', backgroundColor: 'var(--color-primary)' }}></div>
                  <span className="text-sm">MD - 16px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div style={{ width: '24px', height: '20px', backgroundColor: 'var(--color-primary)' }}></div>
                  <span className="text-sm">LG - 24px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div style={{ width: '32px', height: '20px', backgroundColor: 'var(--color-primary)' }}></div>
                  <span className="text-sm">XL - 32px</span>
                </div>
              </div>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Border Radius</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500" style={{ borderRadius: 'var(--radius-sm)' }}></div>
                  <span className="text-sm">Small - 4px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500" style={{ borderRadius: 'var(--radius-md)' }}></div>
                  <span className="text-sm">Medium - 8px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500" style={{ borderRadius: 'var(--radius-lg)' }}></div>
                  <span className="text-sm">Large - 12px</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-pink-500" style={{ borderRadius: 'var(--radius-xl)' }}></div>
                  <span className="text-sm">XL - 16px</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t" style={{ borderColor: 'var(--color-border-base)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <p className="opacity-60">
            Built with Next.js and the Notion Design System
          </p>
          <p className="text-sm opacity-40 mt-2">
            Design tokens extracted from notion.com
          </p>
        </div>
      </footer>
    </div>
  );
}
