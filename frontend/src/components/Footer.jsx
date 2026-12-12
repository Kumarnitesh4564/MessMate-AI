import { Link } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white">
                <UtensilsCrossed className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-slate-900">
                Mess<span className="text-orange-600">Mate</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-slate-600">
              Discover nearby messes, compare daily menus and nutrition, and get
              AI-powered meal recommendations tailored to your budget.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Platform
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/explore" className="hover:text-orange-600">
                  Explore Nearby Messes
                </Link>
              </li>
              <li>
                <Link to="/ai-assistant" className="hover:text-orange-600">
                  AI Meal Assistant
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-orange-600">
                  List Your Mess
                </Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Account
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/login" className="hover:text-orange-600">
                  Customer Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-orange-600">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
          © {CURRENT_YEAR} MessMate. Built for students &amp; working
          professionals.
        </div>
      </div>
    </footer>
  );
}
