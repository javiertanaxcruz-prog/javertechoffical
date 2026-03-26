import { Instagram, Linkedin } from "lucide-react";

function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08z"/>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="space-y-6">
          <div>
            <h3 className="text-3xl font-black tracking-tighter mb-2">JaverTech.</h3>
            <p className="text-white/60 max-w-sm">
              Building digital products that dominate. Based in the future, ready to build yours today.
            </p>
          </div>
          
          <div className="space-y-2 text-white/80">
            <p>
              <a href="mailto:javiertanaxcruz@gmail.com" className="hover:text-white transition-colors">
                javiertanaxcruz@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:3175048877" className="hover:text-white transition-colors">
                317-504-8877
              </a>
            </p>
            <p>
              <a href="https://linktr.ee/javer.tech" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                linktr.ee/javer.tech
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col md:items-end gap-6">
          <div className="flex gap-4">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="https://tiktok.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-300"
              aria-label="TikTok"
            >
              <TikTokIcon size={20} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
          
          <p className="text-white/40 text-sm">
            © 2026 JaverTech. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
