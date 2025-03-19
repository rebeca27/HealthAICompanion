export default function Footer() {
  return (
    <footer className="bg-white border-t py-6 mt-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center mb-2">
              <svg className="h-6 w-6 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span className="ml-2 font-sans font-bold text-primary">HealthAssist AI</span>
            </div>
            <p className="text-sm text-neutral-dark">Personalized health insights powered by AI</p>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-neutral-dark hover:text-primary">
              <span className="sr-only">Privacy Policy</span>
              Privacy Policy
            </a>
            <a href="#" className="text-neutral-dark hover:text-primary">
              <span className="sr-only">Terms of Service</span>
              Terms of Service
            </a>
            <a href="#" className="text-neutral-dark hover:text-primary">
              <span className="sr-only">Contact Us</span>
              Contact Us
            </a>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t text-center text-sm text-neutral-dark">
          <p>© {new Date().getFullYear()} HealthAssist AI. All rights reserved. Not for use in medical emergencies.</p>
        </div>
      </div>
    </footer>
  );
}
