import { Github, Twitter, Linkedin, Rss } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-orange-50 to-red-50 border-t border-orange-200 mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="animate-fade-in-up">
            <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4">About</h3>
            <p className="text-gray-600 leading-relaxed">
              A personal blog exploring technology, programming, and the creative process behind building digital experiences.
            </p>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-warm-primary transition-colors" data-testid="link-category-programming">Programming</a></li>
              <li><a href="#" className="hover:text-warm-primary transition-colors" data-testid="link-category-web">Web Development</a></li>
              <li><a href="#" className="hover:text-warm-primary transition-colors" data-testid="link-category-tech">Technology</a></li>
              <li><a href="#" className="hover:text-warm-primary transition-colors" data-testid="link-category-personal">Personal</a></li>
            </ul>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="p-3 bg-white rounded-full shadow-md text-gray-600 hover:text-warm-primary hover:shadow-lg transition-all duration-300" data-testid="link-social-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white rounded-full shadow-md text-gray-600 hover:text-warm-primary hover:shadow-lg transition-all duration-300" data-testid="link-social-github">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white rounded-full shadow-md text-gray-600 hover:text-warm-primary hover:shadow-lg transition-all duration-300" data-testid="link-social-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div>
              <a href="#" className="inline-flex items-center px-6 py-3 bg-warm-accent text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 enhanced-button transform hover:scale-105" data-testid="link-rss">
                <Rss className="w-4 h-4 mr-2" />
                Subscribe to RSS
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 mt-8 text-center">
          <p className="text-gray-600">
            © 2024 My Dev Blog. Built with <span className="text-red-500">❤️</span> and deployed from Git.
          </p>
        </div>
      </div>
    </footer>
  );
}
